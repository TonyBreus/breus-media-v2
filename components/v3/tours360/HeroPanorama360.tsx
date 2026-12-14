"use client";

import React, { useEffect, useRef, useState } from "react";

export interface HeroPanorama360Props {
  src: string;
  posterSrc: string;
  alt: string;
  initialYawDeg?: number;
  hintText?: string;
}

const VERTEX_SHADER_SRC = `
attribute vec2 a_pos;
varying vec2 v_ndc;
void main() {
  v_ndc = a_pos;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `
precision mediump float;
varying vec2 v_ndc;
uniform sampler2D u_tex;
uniform float u_yaw;
uniform float u_pitch;
uniform float u_aspect;

const float PI = 3.14159265359;
const float HALF_FOV_TAN = 0.767326988; // tan(75 deg / 2)

void main() {
  vec3 ray = normalize(vec3(
    v_ndc.x * HALF_FOV_TAN,
    v_ndc.y * (HALF_FOV_TAN / max(u_aspect, 0.1)),
    1.0
  ));

  float cp = cos(u_pitch);
  float sp = sin(u_pitch);
  vec3 pitched = vec3(
    ray.x,
    ray.y * cp - ray.z * sp,
    ray.y * sp + ray.z * cp
  );

  float cy = cos(u_yaw);
  float sy = sin(u_yaw);
  vec3 dir = vec3(
    pitched.x * cy + pitched.z * sy,
    pitched.y,
    -pitched.x * sy + pitched.z * cy
  );

  float u = 0.5 + atan(dir.x, dir.z) / (2.0 * PI);
  float v = 0.5 - asin(clamp(dir.y, -1.0, 1.0)) / PI;
  gl_FragColor = texture2D(u_tex, vec2(u, v));
}
`;

const MAX_PITCH_RAD = 0.698; // ~40 deg
const AUTO_ROTATE_RAD_PER_SEC = 0.08;
const IDLE_RESUME_MS = 4000;
const DAMPING_FACTOR = 0.14;

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function clampPitch(value: number): number {
  return Math.max(-MAX_PITCH_RAD, Math.min(MAX_PITCH_RAD, value));
}

export function HeroPanorama360({
  src,
  posterSrc,
  alt,
  initialYawDeg = 0,
  hintText = "Демо 360° · Покрутите",
}: HeroPanorama360Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const initialYawRad = (initialYawDeg * Math.PI) / 180;
  const yawRef = useRef(initialYawRad);
  const targetYawRef = useRef(initialYawRad);
  const pitchRef = useRef(0);
  const targetPitchRef = useRef(0);
  const draggingRef = useRef(false);
  const activePointerIdRef = useRef<number | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragDistanceRef = useRef(0);
  const pauseUntilRef = useRef(0);
  const requestDrawRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = (canvas.getContext("webgl", {
      alpha: false,
      antialias: false,
      preserveDrawingBuffer: true,
    }) ||
      canvas.getContext("experimental-webgl", {
        alpha: false,
        antialias: false,
        preserveDrawingBuffer: true,
      })) as WebGLRenderingContext | null;

    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SRC);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      return;
    }

    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "a_pos");
    const uTex = gl.getUniformLocation(program, "u_tex");
    const uYaw = gl.getUniformLocation(program, "u_yaw");
    const uPitch = gl.getUniformLocation(program, "u_pitch");
    const uAspect = gl.getUniformLocation(program, "u_aspect");

    const texture = gl.createTexture();
    if (!texture) {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      return;
    }

    let disposed = false;
    let textureLoaded = false;
    let isInView = true;
    let isPageVisible = document.visibilityState !== "hidden";
    let rafId: number | null = null;
    let lastTimeMs = performance.now();

    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let prefersReduced = reducedMotionMq.matches;

    const syncCanvasSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const drawFrame = () => {
      if (disposed || !textureLoaded) return;
      syncCanvasSize();
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.uniform1i(uTex, 0);
      gl.uniform1f(uYaw, yawRef.current);
      gl.uniform1f(uPitch, pitchRef.current);
      gl.uniform1f(
        uAspect,
        canvas.height > 0 ? canvas.width / canvas.height : 16 / 9
      );

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const scheduleTick = () => {
      if (disposed || rafId !== null || !textureLoaded) return;
      if (!isInView || !isPageVisible) return;
      lastTimeMs = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stopTick = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const tick = (nowMs: number) => {
      rafId = null;
      if (disposed || !textureLoaded || !isInView || !isPageVisible) return;

      const dt = Math.min(0.1, Math.max(0, (nowMs - lastTimeMs) / 1000));
      lastTimeMs = nowMs;

      const canAutoRotate =
        !prefersReduced && !draggingRef.current && nowMs >= pauseUntilRef.current;

      if (canAutoRotate) {
        targetYawRef.current += AUTO_ROTATE_RAD_PER_SEC * dt;
      }

      const yawDiff = targetYawRef.current - yawRef.current;
      const pitchDiff = targetPitchRef.current - pitchRef.current;

      if (Math.abs(yawDiff) > 0.0001 || Math.abs(pitchDiff) > 0.0001) {
        yawRef.current += yawDiff * DAMPING_FACTOR;
        pitchRef.current += pitchDiff * DAMPING_FACTOR;
      } else {
        yawRef.current = targetYawRef.current;
        pitchRef.current = targetPitchRef.current;
      }

      drawFrame();

      const stillMoving =
        canAutoRotate ||
        draggingRef.current ||
        Math.abs(targetYawRef.current - yawRef.current) > 0.0002 ||
        Math.abs(targetPitchRef.current - pitchRef.current) > 0.0002;

      if (stillMoving || (!prefersReduced && nowMs < pauseUntilRef.current)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    requestDrawRef.current = () => {
      if (!textureLoaded) return;
      drawFrame();
      scheduleTick();
    };

    const image = new Image();
    image.decoding = "async";
    image.onload = () => {
      if (disposed) return;
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 0);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(
        gl.TEXTURE_2D,
        gl.TEXTURE_MIN_FILTER,
        gl.LINEAR_MIPMAP_LINEAR
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

      textureLoaded = true;
      drawFrame();
      setIsReady(true);
      scheduleTick();
    };
    image.src = src;

    const resizeObserver = new ResizeObserver(() => {
      if (!textureLoaded) return;
      drawFrame();
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInView = entry.isIntersecting;
        if (isInView && isPageVisible) {
          scheduleTick();
        } else {
          stopTick();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      isPageVisible = document.visibilityState !== "hidden";
      if (isPageVisible && isInView) {
        scheduleTick();
      } else {
        stopTick();
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onReducedMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (!prefersReduced) {
        scheduleTick();
      }
    };
    reducedMotionMq.addEventListener("change", onReducedMotionChange);

    return () => {
      disposed = true;
      requestDrawRef.current = null;
      stopTick();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reducedMotionMq.removeEventListener("change", onReducedMotionChange);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, [src]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    activePointerIdRef.current = e.pointerId;
    draggingRef.current = true;
    dragDistanceRef.current = 0;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    pauseUntilRef.current = performance.now() + IDLE_RESUME_MS;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore synthetic events without active pointer capture
    }
    requestDrawRef.current?.();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || activePointerIdRef.current !== e.pointerId) {
      return;
    }
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    dragDistanceRef.current += Math.hypot(dx, dy);

    targetYawRef.current -= dx * 0.0055;
    targetPitchRef.current = clampPitch(targetPitchRef.current + dy * 0.0045);
    pauseUntilRef.current = performance.now() + IDLE_RESUME_MS;

    if (!hasInteracted && dragDistanceRef.current > 4) {
      setHasInteracted(true);
    }
    requestDrawRef.current?.();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (activePointerIdRef.current !== e.pointerId) return;
    draggingRef.current = false;
    activePointerIdRef.current = null;
    pauseUntilRef.current = performance.now() + IDLE_RESUME_MS;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore synthetic release errors
    }
    requestDrawRef.current?.();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      targetYawRef.current -= 0.22;
      pauseUntilRef.current = performance.now() + IDLE_RESUME_MS;
      if (!hasInteracted) setHasInteracted(true);
      requestDrawRef.current?.();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      targetYawRef.current += 0.22;
      pauseUntilRef.current = performance.now() + IDLE_RESUME_MS;
      if (!hasInteracted) setHasInteracted(true);
      requestDrawRef.current?.();
    }
  };

  return (
    <div
      ref={containerRef}
      data-testid="hero-panorama-360"
      role="application"
      tabIndex={0}
      aria-label={alt}
      style={{ touchAction: "pan-y" }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onKeyDown={handleKeyDown}
      className="v3-focus-ring relative aspect-[16/9] w-full cursor-grab overflow-hidden bg-[#111214] select-none active:cursor-grabbing"
    >
      <img
        src={posterSrc}
        alt={alt}
        fetchPriority="high"
        draggable={false}
        className="h-full w-full object-cover"
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        data-testid="panorama-360-hint"
        aria-hidden={hasInteracted}
        className={`pointer-events-none absolute right-3 bottom-3 rounded-full bg-[#111214]/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-opacity duration-300 ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        {hintText}
      </div>
    </div>
  );
}

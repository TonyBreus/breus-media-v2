"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppHref } from "@/data/v3/siteMapConfig";

const CHANNELS = ["Telegram", "WhatsApp", "Звонок"] as const;
type ContactChannel = (typeof CHANNELS)[number];
type SubmitStatus = "idle" | "submitting" | "success" | "error";

export interface ServiceLeadFormatOptions {
  label: string;
  items: string[];
  defaultItem?: string;
}

export interface ServiceLeadSingleAction {
  whatsappLabel: string;
  otherLabel: string;
}

export function ServiceLeadForm({
  heading,
  subheading,
  defaultTask,
  taskPlaceholder,
  formatOptions,
  singleAction,
}: {
  heading: string;
  subheading: string;
  defaultTask: string;
  taskPlaceholder: string;
  formatOptions?: ServiceLeadFormatOptions;
  singleAction?: ServiceLeadSingleAction;
}) {
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<ContactChannel>("WhatsApp");
  const [contactValue, setContactValue] = useState("");
  const [selectedFormat, setSelectedFormat] = useState(
    formatOptions?.defaultItem ?? formatOptions?.items[0] ?? ""
  );
  const [taskNote, setTaskNote] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const startedAtRef = useRef<number>(0);

  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);

  const composedMessage = [
    `Задача: ${defaultTask}`,
    formatOptions && selectedFormat ? `${formatOptions.label}: ${selectedFormat}` : null,
    name ? `Имя: ${name}` : null,
    `Способ связи: ${channel}${contactValue ? ` (${contactValue})` : ""}`,
    taskNote ? `Детали: ${taskNote}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const whatsappUrl = buildWhatsAppHref(composedMessage);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (singleAction) {
      setStatus("success");
      if (channel === "WhatsApp") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
      return;
    }

    if (contactValue.trim().length < 3) {
      setStatus("error");
      setErrorMessage("Укажите телефон или @username для обратной связи.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          contact: contactValue.trim(),
          channel,
          task: defaultTask,
          message: taskNote.trim(),
          website: honeypot,
          startedAt: startedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !payload?.ok) {
        setStatus("error");
        setErrorMessage(
          payload?.error ||
            "Не удалось отправить заявку. Вы можете написать или позвонить нам напрямую: +995 501 103 183."
        );
        return;
      }

      setStatus("success");
      setName("");
      setContactValue("");
      setTaskNote("");
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setErrorMessage(
        "Сетевая ошибка при отправке. Вы можете связаться с нами напрямую: +995 501 103 183."
      );
    }
  };

  return (
    <div
      id="contact-form"
      className="v3-glass-surface scroll-mt-24 rounded-[28px] p-6 md:p-8"
    >
      <h2 className="text-2xl font-bold tracking-tight md:text-[28px]">
        {heading}
      </h2>
      <p className="mt-2 text-base leading-relaxed text-[var(--v3-text-muted)]">
        {subheading}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4">
        {/* Hidden honeypot field against automated bots */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="v3-lead-website">Website</label>
          <input
            id="v3-lead-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="v3-lead-name"
              className="text-sm font-semibold text-[var(--v3-text-muted)]"
            >
              Имя
            </label>
            <input
              id="v3-lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Как к вам обращаться"
              className="v3-focus-ring w-full rounded-2xl bg-[var(--v3-input-bg)] px-4 py-3 text-base text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/75"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="v3-lead-contact"
              className="text-sm font-semibold text-[var(--v3-text-muted)]"
            >
              Контакт ({channel})
            </label>
            <input
              id="v3-lead-contact"
              type="text"
              required
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              placeholder={
                channel === "Telegram" ? "@username или телефон" : "+995 ..."
              }
              className="v3-focus-ring w-full rounded-2xl bg-[var(--v3-input-bg)] px-4 py-3 text-base text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/75"
            />
          </div>
        </div>

        {formatOptions && formatOptions.items.length > 0 ? (
          <div className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold text-[var(--v3-text-muted)]">
              {formatOptions.label}
            </span>
            <div className="flex flex-wrap gap-2" role="group" aria-label={formatOptions.label}>
              {formatOptions.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedFormat(item)}
                  aria-pressed={selectedFormat === item}
                  className={`v3-focus-ring cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    selectedFormat === item
                      ? "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)]"
                      : "bg-[var(--v3-pill-bg)] text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-semibold text-[var(--v3-text-muted)]">
            Способ связи
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Способ связи">
            {CHANNELS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setChannel(item)}
                aria-pressed={channel === item}
                className={`v3-focus-ring cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  channel === item
                    ? "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)]"
                    : "bg-[var(--v3-pill-bg)] text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="v3-lead-task"
            className="text-sm font-semibold text-[var(--v3-text-muted)]"
          >
            Коротко о задаче
          </label>
          <textarea
            id="v3-lead-task"
            rows={3}
            value={taskNote}
            onChange={(e) => setTaskNote(e.target.value)}
            placeholder={taskPlaceholder}
            className="v3-focus-ring w-full resize-y rounded-2xl bg-[var(--v3-input-bg)] px-4 py-3 text-base text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/75"
          />
        </div>

        <div className="mt-1 flex flex-col items-start gap-2.5">
          {singleAction ? (
            <button
              type="submit"
              data-testid="v3-lead-primary-submit"
              className="v3-btn-tactile v3-focus-ring inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-6 py-3 text-sm font-semibold text-[var(--v3-btn-primary-text)] transition-opacity hover:opacity-90 md:text-base"
            >
              {channel === "WhatsApp" ? (
                <>
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{singleAction.whatsappLabel}</span>
                </>
              ) : (
                <span>{singleAction.otherLabel}</span>
              )}
            </button>
          ) : (
            <>
              <button
                type="submit"
                disabled={status === "submitting"}
                data-testid="v3-lead-email-submit"
                className="v3-btn-tactile v3-focus-ring inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-7 py-3 text-base font-semibold text-[var(--v3-btn-primary-text)] shadow-sm transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
              >
                <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {status === "submitting" ? "Отправляем..." : "Отправить заявку"}
                </span>
              </button>
              <p className="text-xs leading-relaxed text-[var(--v3-text-muted)] sm:text-sm">
                Нажимая кнопку, вы соглашаетесь на обработку контактных данных.
              </p>
            </>
          )}
        </div>

        {status === "success" ? (
          <div
            role="status"
            data-testid="v3-lead-status-success"
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[var(--v3-pill-bg)] px-4 py-3 text-sm leading-relaxed text-[var(--v3-text)]"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <Check className="h-4 w-4 shrink-0 text-[var(--v3-accent-gold)]" aria-hidden="true" />
              {singleAction
                ? channel === "WhatsApp"
                  ? "Сообщение сформировано — если окно не открылось автоматически, перейдите по кнопке ниже."
                  : "Заявка зафиксирована — мы свяжемся с вами по указанному контакту."
                : "Заявка отправлена! Мы получили ваши контакты и свяжемся с вами в ближайшее время."}
            </span>
            {singleAction && channel === "WhatsApp" ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-focus-ring font-semibold text-[var(--v3-accent-gold-text)] underline underline-offset-4"
              >
                Открыть WhatsApp →
              </a>
            ) : null}
          </div>
        ) : null}

        {status === "error" ? (
          <div
            role="alert"
            data-testid="v3-lead-status-error"
            className="flex items-start gap-2.5 rounded-2xl border border-[var(--v3-accent-terracotta)]/40 bg-[var(--v3-pill-bg)] px-4 py-3 text-sm leading-relaxed text-[var(--v3-text)]"
          >
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--v3-accent-terracotta)]"
              aria-hidden="true"
            />
            <span>{errorMessage}</span>
          </div>
        ) : null}
      </form>
    </div>
  );
}

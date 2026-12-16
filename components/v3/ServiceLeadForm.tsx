"use client";

import React, { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppHref } from "@/data/v3/siteMapConfig";

const CHANNEL_IDS = ["Telegram", "WhatsApp", "Call"] as const;
type ContactChannelId = (typeof CHANNEL_IDS)[number];
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const FORM_COPY = {
  ru: {
    channelLabels: {
      Telegram: "Telegram",
      WhatsApp: "WhatsApp",
      Call: "Звонок",
    } as Record<ContactChannelId, string>,
    nameLabel: "Имя",
    namePlaceholder: "Как к вам обращаться",
    contactLabel: "Телефон или @username",
    telegramPlaceholder: "@username или телефон",
    phonePlaceholder: "+995 ...",
    preferredChannel: "Где удобнее получить расчёт",
    taskLabel: "Коротко о задаче",
    submitIdle: "Отправить заявку",
    submitBusy: "Отправляем...",
    consent: "Нажимая кнопку, вы соглашаетесь на обработку контактных данных.",
    errContact: "Укажите телефон или @username для обратной связи.",
    errSubmit:
      "Не удалось отправить заявку. Вы можете написать или позвонить нам напрямую: +995 501 103 183.",
    errNetwork:
      "Сетевая ошибка при отправке. Вы можете связаться с нами напрямую: +995 501 103 183.",
    successWhatsapp:
      "Сообщение сформировано — если окно не открылось автоматически, перейдите по кнопке ниже.",
    successOther:
      "Заявка зафиксирована — мы свяжемся с вами по указанному контакту.",
    successSubmitted:
      "Заявка отправлена! Мы получили ваши контакты и свяжемся с вами в ближайшее время.",
    openWhatsapp: "Открыть WhatsApp →",
    waTask: "Задача",
    waName: "Имя",
    waChannel: "Способ связи",
    waDetails: "Детали",
  },
  en: {
    channelLabels: {
      Telegram: "Telegram",
      WhatsApp: "WhatsApp",
      Call: "Call",
    } as Record<ContactChannelId, string>,
    nameLabel: "Name",
    namePlaceholder: "Your name",
    contactLabel: "Phone or @username",
    telegramPlaceholder: "@username or phone",
    phonePlaceholder: "+995 ...",
    preferredChannel: "Where to send your quote",
    taskLabel: "Brief project details",
    submitIdle: "Send Request",
    submitBusy: "Sending...",
    consent:
      "By clicking the button, you agree to the processing of your contact details.",
    errContact: "Please enter a phone number or @username so we can reach you.",
    errSubmit:
      "Could not send the request. You can message or call us directly: +995 501 103 183.",
    errNetwork:
      "Network error while sending. You can contact us directly: +995 501 103 183.",
    successWhatsapp:
      "Message prepared — if the window did not open automatically, click the link below.",
    successOther:
      "Request saved — we will contact you via the channel you provided.",
    successSubmitted:
      "Request sent! We received your details and will get back to you shortly.",
    openWhatsapp: "Open WhatsApp →",
    waTask: "Task",
    waName: "Name",
    waChannel: "Preferred channel",
    waDetails: "Details",
  },
} as const;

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
  locale = "ru",
}: {
  heading: string;
  subheading: string;
  defaultTask: string;
  taskPlaceholder: string;
  formatOptions?: ServiceLeadFormatOptions;
  singleAction?: ServiceLeadSingleAction;
  locale?: "ru" | "en";
}) {
  const copy = FORM_COPY[locale];
  const [name, setName] = useState("");
  const [channel, setChannel] = useState<ContactChannelId>("WhatsApp");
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

  useEffect(() => {
    const onPrefillTask = (event: Event) => {
      const customEvent = event as CustomEvent<{
        text?: string;
        format?: string;
      }>;
      const text = customEvent.detail?.text?.trim();
      const format = customEvent.detail?.format?.trim();
      if (format && formatOptions?.items.includes(format)) {
        setSelectedFormat(format);
      }
      if (text) {
        setTaskNote(text);
      }
    };
    window.addEventListener("v3-prefill-task", onPrefillTask);
    return () => window.removeEventListener("v3-prefill-task", onPrefillTask);
  }, [formatOptions]);

  const channelLabel = copy.channelLabels[channel];

  const composedMessage = [
    `${copy.waTask}: ${defaultTask}`,
    formatOptions && selectedFormat ? `${formatOptions.label}: ${selectedFormat}` : null,
    name ? `${copy.waName}: ${name}` : null,
    `${copy.waChannel}: ${channelLabel}${contactValue ? ` (${contactValue})` : ""}`,
    taskNote ? `${copy.waDetails}: ${taskNote}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const whatsappUrl = buildWhatsAppHref(composedMessage, locale);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (singleAction && channel === "WhatsApp") {
      setStatus("success");
      window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      return;
    }

    if (contactValue.trim().length < 3) {
      setStatus("error");
      setErrorMessage(copy.errContact);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const formatLine =
      formatOptions && selectedFormat
        ? `${formatOptions.label}: ${selectedFormat}`
        : "";
    const trimmedNote = taskNote.trim();
    const submittedMessage = [formatLine, trimmedNote]
      .filter(Boolean)
      .join("\n");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          contact: contactValue.trim(),
          channel: channelLabel,
          task: defaultTask,
          message: submittedMessage,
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
          locale === "ru" && payload?.error ? payload.error : copy.errSubmit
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
      setErrorMessage(copy.errNetwork);
    }
  };

  return (
    <div
      id="contact-form"
      className="v3-surface-raised scroll-mt-24 rounded-[var(--v3-radius-media)] p-4 sm:p-6 md:p-8"
    >
      <h2 className="text-[22px] leading-[1.2] font-bold tracking-[-0.016em] md:text-[32px] md:leading-[1.15] md:tracking-[-0.024em]">
        {heading}
      </h2>
      <p className="mt-1.5 max-w-[52ch] text-[14px] leading-[1.45] text-[var(--v3-text-muted)] md:mt-2 md:text-[17px] md:leading-[1.55]">
        {subheading}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-3.5 grid grid-cols-1 gap-2.5 md:mt-7 md:gap-5"
      >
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

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:items-end sm:gap-4">
          <div className="flex flex-col gap-1 md:gap-1.5">
            <label
              htmlFor="v3-lead-name"
              className="text-[13px] leading-[1.3] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] md:text-[14px]"
            >
              {copy.nameLabel}
            </label>
            <input
              id="v3-lead-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={copy.namePlaceholder}
              className="v3-focus-ring h-11 w-full rounded-[var(--v3-radius-inner)] bg-[var(--v3-surface-1)] px-3.5 text-[16px] leading-6 text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/85 transition-colors duration-150 hover:bg-[var(--v3-surface-2)] focus:bg-[var(--v3-surface-raised)] md:h-12 md:px-4"
            />
          </div>

          <div className="flex flex-col gap-1 md:gap-1.5">
            <label
              htmlFor="v3-lead-contact"
              className="text-[13px] leading-[1.3] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] md:text-[14px]"
            >
              {copy.contactLabel}
            </label>
            <input
              id="v3-lead-contact"
              type="text"
              required
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              aria-invalid={status === "error" && contactValue.trim().length < 3}
              aria-describedby={status === "error" ? "v3-lead-error" : undefined}
              placeholder={
                channel === "Telegram"
                  ? copy.telegramPlaceholder
                  : copy.phonePlaceholder
              }
              className="v3-focus-ring h-11 w-full rounded-[var(--v3-radius-inner)] bg-[var(--v3-surface-1)] px-3.5 text-[16px] leading-6 text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/85 transition-colors duration-150 hover:bg-[var(--v3-surface-2)] focus:bg-[var(--v3-surface-raised)] aria-invalid:ring-1 aria-invalid:ring-inset aria-invalid:ring-[var(--v3-accent-figure)] md:h-12 md:px-4"
            />
          </div>
        </div>

        {formatOptions && formatOptions.items.length > 0 ? (
          <div className="flex flex-col gap-1 md:gap-1.5">
            <span className="text-[13px] leading-[1.3] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] md:text-[14px]">
              {formatOptions.label}
            </span>
            <div className="flex flex-wrap gap-1.5 md:gap-2" role="group" aria-label={formatOptions.label}>
              {formatOptions.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedFormat(item)}
                  aria-pressed={selectedFormat === item}
                  className={`v3-focus-ring relative h-9 cursor-pointer whitespace-nowrap rounded-full px-3.5 text-[13px] font-medium transition-colors duration-150 after:absolute after:inset-x-0 after:-inset-y-1 md:h-10 md:px-4 md:text-[14px] ${
                    selectedFormat === item
                      ? "bg-[var(--v3-surface-raised)] text-[var(--v3-text)] ring-[1.5px] ring-inset ring-[var(--v3-text)]"
                      : "bg-[var(--v3-surface-1)] text-[var(--v3-text)] hover:bg-[var(--v3-surface-2)]"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-1 md:gap-1.5">
          <span className="text-[13px] leading-[1.3] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] md:text-[14px]">
            {copy.preferredChannel}
          </span>
          <div
            className="grid h-[52px] grid-cols-3 gap-1 rounded-full bg-[var(--v3-surface-1)] p-1 sm:max-w-[360px] md:h-12"
            role="group"
            aria-label={copy.preferredChannel}
          >
            {CHANNEL_IDS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setChannel(item)}
                aria-pressed={channel === item}
                className={`v3-focus-ring h-11 cursor-pointer rounded-full text-center text-[13px] font-semibold transition-colors duration-150 md:h-10 md:text-[14px] ${
                  channel === item
                    ? "bg-[var(--v3-header-cta-bg)] text-[var(--v3-header-cta-text)]"
                    : "text-[var(--v3-text-muted)] hover:text-[var(--v3-text)]"
                }`}
              >
                {copy.channelLabels[item]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1 md:gap-1.5">
          <label
            htmlFor="v3-lead-task"
            className="text-[13px] leading-[1.3] font-medium tracking-[0.005em] text-[var(--v3-text-muted)] md:text-[14px]"
          >
            {copy.taskLabel}
          </label>
          <textarea
            id="v3-lead-task"
            rows={2}
            value={taskNote}
            onChange={(e) => setTaskNote(e.target.value)}
            placeholder={taskPlaceholder}
            className="v3-focus-ring min-h-[60px] w-full resize-y rounded-[var(--v3-radius-inner)] bg-[var(--v3-surface-1)] px-3.5 py-2 text-[16px] leading-6 text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/85 transition-colors duration-150 hover:bg-[var(--v3-surface-2)] focus:bg-[var(--v3-surface-raised)] md:min-h-[68px] md:px-4 md:py-3"
          />
        </div>

        <div className="flex flex-col items-start gap-1.5 md:gap-2">
          {singleAction ? (
            <button
              type="submit"
              disabled={status === "submitting"}
              data-testid="v3-lead-primary-submit"
              className="v3-btn-tactile v3-focus-ring inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-cta-bg)] px-6 text-[15px] font-semibold tracking-[-0.005em] text-[var(--v3-cta-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--v3-cta-bg-hover)] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 sm:w-auto md:px-7 md:text-[16px]"
            >
              {channel === "WhatsApp" ? (
                <>
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{singleAction.whatsappLabel}</span>
                </>
              ) : (
                <span>
                  {status === "submitting" ? copy.submitBusy : singleAction.otherLabel}
                </span>
              )}
            </button>
          ) : (
            <>
              <div className="grid w-full grid-cols-[1fr_48px] gap-2 sm:flex sm:w-auto sm:items-center sm:gap-3">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  data-testid="v3-lead-email-submit"
                  className="v3-btn-tactile v3-focus-ring inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-cta-bg)] px-6 text-[15px] font-semibold tracking-[-0.005em] text-[var(--v3-cta-text)] transition-[background-color,transform] duration-150 hover:bg-[var(--v3-cta-bg-hover)] active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 sm:w-auto md:px-7 md:text-[16px]"
                >
                  <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {status === "submitting" ? copy.submitBusy : copy.submitIdle}
                  </span>
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="v3-lead-whatsapp-direct"
                  aria-label="WhatsApp"
                  className="v3-btn-tactile v3-focus-ring inline-flex h-12 w-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--v3-surface-1)] text-[var(--v3-text)] transition-colors duration-150 hover:bg-[var(--v3-surface-2)] sm:w-auto sm:px-5 sm:text-[15px] sm:font-semibold"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">WhatsApp</span>
                </a>
              </div>
              <p className="max-w-[60ch] text-[12px] leading-[1.35] text-[var(--v3-text-muted)]">
                {copy.consent}
              </p>
            </>
          )}
        </div>

        {status === "success" ? (
          <div
            role="status"
            data-testid="v3-lead-status-success"
            className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--v3-radius-inner)] bg-[var(--v3-surface-1)] px-3 py-2.5 text-[13px] leading-[1.45] text-[var(--v3-text)] md:px-4 md:py-3 md:text-[14px]"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--v3-text)] text-[var(--v3-surface-raised)]">
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              {singleAction
                ? channel === "WhatsApp"
                  ? copy.successWhatsapp
                  : copy.successOther
                : copy.successSubmitted}
            </span>
            {singleAction && channel === "WhatsApp" ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-focus-ring inline-flex min-h-6 items-center font-semibold text-[var(--v3-text)] underline decoration-[color-mix(in_srgb,var(--v3-text)_35%,transparent)] decoration-1 underline-offset-4 hover:decoration-[var(--v3-text)]"
              >
                {copy.openWhatsapp}
              </a>
            ) : null}
          </div>
        ) : null}

        {status === "error" ? (
          <div
            id="v3-lead-error"
            role="alert"
            data-testid="v3-lead-status-error"
            className="flex items-start gap-2.5 rounded-[var(--v3-radius-inner)] bg-[var(--v3-error-tint)] px-3 py-2.5 text-[13px] leading-[1.45] text-[var(--v3-text)] md:px-4 md:py-3 md:text-[14px]"
          >
            <AlertCircle
              className="mt-[2px] h-4 w-4 shrink-0 text-[var(--v3-accent-figure)]"
              aria-hidden="true"
            />
            <span>{errorMessage}</span>
          </div>
        ) : null}
      </form>
    </div>
  );
}

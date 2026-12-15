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

    if (singleAction) {
      setStatus("success");
      if (channel === "WhatsApp") {
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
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
      className="v3-glass-surface scroll-mt-24 rounded-[24px] p-4 sm:p-6 md:rounded-[28px] md:p-8"
    >
      <h2 className="text-xl leading-tight font-bold tracking-tight md:text-[28px]">
        {heading}
      </h2>
      <p className="mt-1 text-sm leading-snug text-[var(--v3-text-muted)] md:mt-2 md:text-base">
        {subheading}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-3.5 grid grid-cols-1 gap-2.5 md:mt-6 md:gap-4"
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

        <div className="grid grid-cols-2 items-end gap-2.5 sm:gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="v3-lead-name"
              className="text-xs font-semibold text-[var(--v3-text-muted)] md:text-sm"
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
              className="v3-focus-ring w-full rounded-xl bg-[var(--v3-input-bg)] px-3 py-2 text-base text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/75 md:rounded-2xl md:px-4 md:py-3"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="v3-lead-contact"
              className="text-xs font-semibold text-[var(--v3-text-muted)] md:text-sm"
            >
              {copy.contactLabel}
            </label>
            <input
              id="v3-lead-contact"
              type="text"
              required
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              placeholder={
                channel === "Telegram"
                  ? copy.telegramPlaceholder
                  : copy.phonePlaceholder
              }
              className="v3-focus-ring w-full rounded-xl bg-[var(--v3-input-bg)] px-3 py-2 text-base text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/75 md:rounded-2xl md:px-4 md:py-3"
            />
          </div>
        </div>

        {formatOptions && formatOptions.items.length > 0 ? (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-[var(--v3-text-muted)] md:text-sm">
              {formatOptions.label}
            </span>
            <div className="flex flex-wrap gap-1.5 md:gap-2" role="group" aria-label={formatOptions.label}>
              {formatOptions.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSelectedFormat(item)}
                  aria-pressed={selectedFormat === item}
                  className={`v3-focus-ring cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors md:px-4 md:py-2 md:text-sm ${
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
          <span className="text-xs font-semibold text-[var(--v3-text-muted)] md:text-sm">
            {copy.preferredChannel}
          </span>
          <div
            className="grid grid-cols-3 gap-1.5 sm:flex sm:flex-wrap sm:gap-2"
            role="group"
            aria-label={copy.preferredChannel}
          >
            {CHANNEL_IDS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setChannel(item)}
                aria-pressed={channel === item}
                className={`v3-focus-ring cursor-pointer rounded-full px-2.5 py-1.5 text-center text-xs font-semibold transition-colors md:px-4 md:py-2 md:text-sm ${
                  channel === item
                    ? "bg-[var(--v3-btn-primary-bg)] text-[var(--v3-btn-primary-text)]"
                    : "bg-[var(--v3-pill-bg)] text-[var(--v3-text)] hover:bg-[var(--v3-pill-hover)]"
                }`}
              >
                {copy.channelLabels[item]}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="v3-lead-task"
            className="text-xs font-semibold text-[var(--v3-text-muted)] md:text-sm"
          >
            {copy.taskLabel}
          </label>
          <textarea
            id="v3-lead-task"
            rows={2}
            value={taskNote}
            onChange={(e) => setTaskNote(e.target.value)}
            placeholder={taskPlaceholder}
            className="v3-focus-ring w-full resize-y rounded-xl bg-[var(--v3-input-bg)] px-3 py-2 text-base text-[var(--v3-text)] placeholder:text-[var(--v3-text-muted)]/75 md:rounded-2xl md:px-4 md:py-3"
          />
        </div>

        <div className="mt-1 flex flex-col items-start gap-2.5">
          {singleAction ? (
            <button
              type="submit"
              data-testid="v3-lead-primary-submit"
              className="v3-btn-tactile v3-focus-ring inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-6 py-2.5 text-sm font-semibold text-[var(--v3-btn-primary-text)] transition-opacity hover:opacity-90 sm:w-auto md:min-h-[48px] md:py-3 md:text-base"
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
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  data-testid="v3-lead-email-submit"
                  className="v3-btn-tactile v3-focus-ring inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--v3-btn-primary-bg)] px-7 py-2.5 text-base font-semibold text-[var(--v3-btn-primary-text)] shadow-sm transition-opacity hover:opacity-90 disabled:cursor-wait disabled:opacity-70 sm:w-auto md:min-h-[48px] md:py-3"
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
                  className="v3-btn-tactile v3-focus-ring inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[var(--v3-surface-border)] bg-[var(--v3-pill-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--v3-text)] transition-colors hover:bg-[var(--v3-pill-hover)] sm:w-auto md:min-h-[48px] md:py-3 md:text-base"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
              <p className="text-[11px] leading-snug text-[var(--v3-text-muted)] md:text-xs">
                {copy.consent}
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
                  ? copy.successWhatsapp
                  : copy.successOther
                : copy.successSubmitted}
            </span>
            {singleAction && channel === "WhatsApp" ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="v3-focus-ring font-semibold text-[var(--v3-accent-gold-text)] underline underline-offset-4"
              >
                {copy.openWhatsapp}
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

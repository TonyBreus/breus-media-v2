import { NextResponse } from "next/server";

interface ContactRequestBody {
  name?: string;
  contact?: string;
  channel?: string;
  message?: string;
  task?: string;
  website?: string;
  startedAt?: number;
}

const MIN_FILL_MS = 2000;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactRequestBody;

    // Honeypot check: silently succeed without forwarding spam
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    // Minimum form fill time check (>= 2000ms)
    const startedAt = Number(body.startedAt);
    if (!Number.isFinite(startedAt) || Date.now() - startedAt < MIN_FILL_MS) {
      return NextResponse.json(
        { ok: false, error: "Пожалуйста, заполните форму немного подробнее." },
        { status: 400 }
      );
    }

    const contact = typeof body.contact === "string" ? body.contact.trim() : "";
    if (contact.length < 3) {
      return NextResponse.json(
        { ok: false, error: "Укажите корректный контакт для обратной связи." },
        { status: 400 }
      );
    }

    const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
    if (!accessKey) {
      return NextResponse.json(
        {
          ok: false,
          error: "Сервис отправки временно не настроен. Свяжитесь с нами по номеру +995 501 103 183.",
        },
        { status: 503 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const channel = typeof body.channel === "string" ? body.channel.trim() : "WhatsApp";
    const task = typeof body.task === "string" ? body.task.trim() : "Заявка с сайта Breus Media";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    const web3Response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        subject: `Breus Media — ${task}`,
        from_name: name || "Клиент с сайта Breus Media",
        name: name || "Не указано",
        contact,
        channel,
        task,
        message: message || "Без дополнительных комментариев",
      }),
    });

    const result = (await web3Response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;

    if (!web3Response.ok || !result?.success) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Не удалось доставить заявку. Попробуйте ещё раз или напишите на +995 501 103 183.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Не удалось обработать запрос. Свяжитесь с нами по номеру +995 501 103 183.",
      },
      { status: 500 }
    );
  }
}

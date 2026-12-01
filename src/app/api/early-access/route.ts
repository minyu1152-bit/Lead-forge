import { appendFile, mkdir } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { FORM_ERROR_CODES, formMessages } from "@/lib/form-messages";

type EarlyAccessPayload = {
  name: string;
  company: string;
  trade: string;
  email: string;
  phone: string;
  message?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(body: unknown): { data: EarlyAccessPayload } | { error: string } {
  if (!body || typeof body !== "object") {
    return { error: "Invalid request body." };
  }

  const record = body as Record<string, unknown>;
  const name = typeof record.name === "string" ? record.name.trim() : "";
  const company = typeof record.company === "string" ? record.company.trim() : "";
  const trade = typeof record.trade === "string" ? record.trade.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const phone = typeof record.phone === "string" ? record.phone.trim() : "";
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (!name || !company || !trade || !email || !phone) {
    return { error: "Please fill in all required fields." };
  }

  if (!EMAIL_PATTERN.test(email)) {
    return { error: "Please enter a valid email address." };
  }

  if (phone.length < 7) {
    return { error: "Please enter a valid phone number." };
  }

  return { data: { name, company, trade, email, phone, message } };
}

async function persistLocally(entry: EarlyAccessPayload & { submittedAt: string }) {
  const dataDir = path.join(process.cwd(), "data");
  const filePath = path.join(dataDir, "submissions.jsonl");

  await mkdir(dataDir, { recursive: true });
  await appendFile(filePath, `${JSON.stringify(entry)}\n`, "utf8");

  return { storage: "file" as const, path: "data/submissions.jsonl" };
}

async function forwardToWebhook(entry: EarlyAccessPayload & { submittedAt: string }) {
  const webhookUrl = process.env.LEAD_FORGE_WEBHOOK_URL;
  if (!webhookUrl) {
    return null;
  }

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.LEAD_FORGE_WEBHOOK_SECRET
        ? { Authorization: `Bearer ${process.env.LEAD_FORGE_WEBHOOK_SECRET}` }
        : {}),
    },
    body: JSON.stringify(entry),
  });

  if (!response.ok) {
    throw new Error(`Webhook returned ${response.status}`);
  }

  return { storage: "webhook" as const };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON." }, { status: 400 });
  }

  const validated = validate(body);
  if ("error" in validated) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }

  const entry = {
    ...validated.data,
    submittedAt: new Date().toISOString(),
  };

  const destinations: string[] = [];

  try {
    const webhookResult = await forwardToWebhook(entry);
    if (webhookResult) {
      destinations.push("webhook");
    }
  } catch (err) {
    console.error("[early-access] webhook failed", err);
    return NextResponse.json(
      {
        ok: false,
        code: FORM_ERROR_CODES.WEBHOOK_FAILED,
        error: formMessages.webhookFailed,
      },
      { status: 502 },
    );
  }

  // On serverless hosts (e.g. Vercel), the filesystem is ephemeral—webhook or external storage is recommended.
  const allowFile =
    process.env.LEAD_FORGE_SAVE_TO_FILE === "true" ||
    process.env.NODE_ENV === "development" ||
    process.env.VERCEL !== "1";

  if (allowFile) {
    try {
      await persistLocally(entry);
      destinations.push("file");
    } catch (err) {
      console.error("[early-access] file persist failed", err);
      if (destinations.length === 0) {
        return NextResponse.json(
          {
            ok: false,
            code: FORM_ERROR_CODES.STORAGE_UNAVAILABLE,
            error: formMessages.storageUnavailable,
          },
          { status: 503 },
        );
      }
    }
  }

  if (destinations.length === 0) {
    console.log("[early-access] submission (no persistence configured)", {
      company: entry.company,
      trade: entry.trade,
      email: entry.email,
    });
    return NextResponse.json(
      {
        ok: false,
        code: FORM_ERROR_CODES.STORAGE_UNAVAILABLE,
        error: formMessages.storageUnavailable,
      },
      { status: 503 },
    );
  }

  return NextResponse.json({ ok: true, destinations });
}
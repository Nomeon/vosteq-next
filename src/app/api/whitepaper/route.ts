import { open } from "node:fs/promises";
import { join } from "node:path";
import { Readable } from "node:stream";
import nodemailer from "nodemailer";
import { z } from "zod";
import { whitepaperFilename, whitepaperFieldLimit } from "@/app/whitepaper/whitepaper";

const detailsSchema = z.object({
  fullName: z.string().trim().min(1).max(whitepaperFieldLimit),
  companyName: z.string().trim().min(1).max(whitepaperFieldLimit),
  website: z.literal("").optional(),
});

const pdfPath = join(process.cwd(), "src/app/api/whitepaper", whitepaperFilename);

export async function POST(request: Request) {
  if (request.headers.get("Content-Type")?.split(";")[0]?.trim() !== "application/json") {
    return Response.json({ message: "Unsupported content type" }, { status: 415 });
  }

  const details = detailsSchema.safeParse(await request.json().catch(() => null));
  if (!details.success) {
    return Response.json({ message: "Invalid form details" }, { status: 400 });
  }

  const sender = process.env.SMTP_SERVER_USERNAME;
  const recipient = process.env.MAIL_RECEIVER;
  const host = process.env.SMTP_SERVER_HOST;
  const password = process.env.SMTP_SERVER_PASSWORD;

  if (!sender || !recipient || !host || !password) {
    console.error("Whitepaper download: SMTP settings are incomplete.");
    return Response.json({ message: "Download unavailable" }, { status: 503 });
  }

  try {
    const file = await open(pdfPath, "r");

    try {
      const mail = nodemailer.createTransport({
        host,
        port: 465,
        secure: true,
        auth: { user: sender, pass: password },
        connectionTimeout: 10_000,
        greetingTimeout: 10_000,
        socketTimeout: 20_000,
      });

      await mail.sendMail({
        from: { name: "Vosteq whitepaper", address: sender },
        to: recipient,
        subject: "Whitepaper aangevraagd: Op weg naar de autonome fabriek",
        text: `Volledige naam: ${details.data.fullName}\nBedrijfsnaam: ${details.data.companyName}`,
      });

      const stream = Readable.toWeb(file.createReadStream());
      return new Response(stream as ReadableStream, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": `attachment; filename="${whitepaperFilename}"`,
          "Cache-Control": "private, no-store",
        },
      });
    } catch (error) {
      await file.close();
      throw error;
    }
  } catch {
    console.error("Whitepaper download: could not send the request or open the PDF.");
    return Response.json({ message: "Download unavailable" }, { status: 503 });
  }
}

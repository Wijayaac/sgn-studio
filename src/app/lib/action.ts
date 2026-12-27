"use server";

import { redirect } from "next/navigation";
import nodemailer from "nodemailer";

const SEND_FAILED = "Pesan gagal dikirim. Silakan coba lagi atau hubungi kami lewat WhatsApp.";

export async function sendEmail(formData: FormData): Promise<{ error: string }> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();
  const name = field("name");
  const email = field("email");
  const message = field("message");

  if (!name || name.length > 100 || email.length > 200 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) || message.length > 5000) {
    return { error: "Mohon periksa kembali nama, email, dan pesan anda." };
  }

  if (!(await isHuman(field("cf-turnstile-response")))) {
    return { error: "Verifikasi keamanan gagal. Silakan coba lagi." };
  }

  try {
    const transport = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USERNAME,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transport.sendMail({
      from: process.env.SMTP_USERNAME,
      to: "Sgnstudio09@gmail.com",
      replyTo: email,
      subject: `Message from ${name} <${email}>`,
      text: `Nama : ${name}\nEmail pengirim: ${email}\nPesan : ${message}`,
    });
  } catch (error) {
    console.error(error);
    return { error: SEND_FAILED };
  }

  redirect("/thank-you");
}

async function isHuman(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !token) {
    if (!secret) console.error("TURNSTILE_SECRET_KEY is not set");
    return false;
  }

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      cache: "no-store",
    });
    const result = await response.json();
    return result.success === true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

"use server";

import { redirect } from "next/navigation";
import nodemailer from "nodemailer";

import { BUDGET_RANGES, PROJECT_TYPES } from "./options";

const SEND_FAILED = "Pesan gagal dikirim. Silakan coba lagi atau hubungi kami lewat WhatsApp.";

export async function sendEmail(formData: FormData): Promise<{ error: string }> {
  const field = (key: string) => String(formData.get(key) ?? "").trim();
  const firstName = field("firstName");
  const lastName = field("lastName");
  const email = field("email");
  const phone = field("phone");
  const projectType = field("projectType");
  const budget = field("budget");
  const message = field("message");
  const name = `${firstName} ${lastName}`;

  const isValid =
    firstName &&
    lastName &&
    firstName.length <= 50 &&
    lastName.length <= 50 &&
    email.length <= 200 &&
    /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) &&
    phone.length <= 30 &&
    PROJECT_TYPES.includes(projectType) &&
    (!budget || BUDGET_RANGES.includes(budget)) &&
    message.length <= 5000;

  if (!isValid) {
    return { error: "Mohon periksa kembali data yang anda isi." };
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
      subject: `${projectType}: ${name}`,
      text: [`Nama : ${name}`, `Email : ${email}`, `WhatsApp / Telepon : ${phone || "-"}`, `Jenis proyek : ${projectType}`, `Perkiraan anggaran : ${budget || "-"}`, `Pesan : ${message || "-"}`].join("\n"),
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

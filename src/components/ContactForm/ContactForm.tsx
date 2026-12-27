"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";

import styles from "./ContactForm.module.css";
import { sendEmail } from "@/app/lib/action";

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: { sitekey: string; theme: "light"; size: "flexible" }) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

function ContactForm() {
  const captcha = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>();
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);

  useEffect(() => {
    return () => {
      if (widgetId.current) {
        window.turnstile?.remove(widgetId.current);
        widgetId.current = undefined;
      }
    };
  }, []);

  // onReady runs on every mount, so the widget also shows after client-side navigation
  const renderCaptcha = () => {
    const sitekey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
    if (!sitekey || !captcha.current || widgetId.current) {
      return;
    }
    widgetId.current = window.turnstile?.render(captcha.current, { sitekey, theme: "light", size: "flexible" });
  };

  const submit = async (formData: FormData) => {
    setError("");
    setIsSending(true);
    const result = await sendEmail(formData);
    // only reached on failure, success redirects
    if (result?.error) {
      setError(result.error);
      setIsSending(false);
      // a token can only be used once
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
  };

  return (
    <section className={styles.contact} id='contact'>
      <div className={styles.intro} data-fade>
        <h2>Hubungi kami</h2>
        <p>Jangan ragu untuk menghubungi kami</p>
      </div>
      <div className={styles["form-wrapper"]} data-fade>
      <Script src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit' onReady={renderCaptcha} />
      <form action={submit}>
        <div className={styles.field}>
          <label htmlFor='name'>Nama *</label>
          <input name='name' id='name' required maxLength={100} />
        </div>
        <div className={styles.field}>
          <label htmlFor='email'>Email *</label>
          <input name='email' type='email' id='email' required maxLength={200} />
        </div>
        <div className={styles.field}>
          <label htmlFor='message'>Pesan</label>
          <textarea name='message' id='message' maxLength={5000} />
        </div>
        <div className={styles.field} ref={captcha} />
        {error && (
          <p className={`${styles.field} ${styles.error}`} role='alert'>
            {error}
          </p>
        )}

        <button className='btn' disabled={isSending}>
          {isSending ? "Mengirim..." : "Kirim"}
        </button>
      </form>
      </div>
    </section>
  );
}

export default ContactForm;

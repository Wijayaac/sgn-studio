"use client";

import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";

import styles from "./ContactForm.module.css";
import { sendEmail } from "@/app/lib/action";
import { BUDGET_RANGES, PROJECT_TYPES } from "@/app/lib/options";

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

  // onSubmit instead of a form action, so a failed send keeps what the visitor typed
  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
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
      <Script src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit' onReady={renderCaptcha} />
      <div className={styles.card}>
        <div className={styles.intro} data-fade>
          <p className={styles.eyebrow}>Hubungi kami</p>
          <h2>Mari wujudkan sesuatu yang bertahan lama.</h2>
          <p className={styles.lead}>Ceritakan rencana anda, baik rumah tinggal, kos-kosan, maupun villa. Kami senang mendengarnya.</p>
        </div>

        <div className={styles.info} data-fade>
          <div>
            <h3>Email</h3>
            <a href='mailto:Sgnstudio09@gmail.com'>Sgnstudio09@gmail.com</a>
          </div>
          <div>
            <h3>WhatsApp</h3>
            <a className={styles.whatsapp} href='https://wa.me/6281239361110' target='_blank' rel='noopener noreferrer'>
              Chat di WhatsApp
            </a>
          </div>
          <hr />
          <div>
            <h3>Berbasis di</h3>
            <p>Denpasar, Bali</p>
          </div>
          <div>
            <h3>Ikuti karya kami</h3>
            <a href='https://www.instagram.com/sgn.studio/' target='_blank' rel='noopener noreferrer'>
              Instagram @sgn.studio
            </a>
          </div>
        </div>

        <div className={styles.panel} data-fade>
          <h3>Ceritakan proyek anda.</h3>
          <p>Isi data di bawah ini, kami akan segera menghubungi anda.</p>
          <form onSubmit={submit} className={styles.form}>
            <div className={styles.field}>
              <label htmlFor='firstName'>Nama depan *</label>
              <input name='firstName' id='firstName' placeholder='Nama depan anda' autoComplete='given-name' required maxLength={50} />
            </div>
            <div className={styles.field}>
              <label htmlFor='lastName'>Nama belakang *</label>
              <input name='lastName' id='lastName' placeholder='Nama belakang anda' autoComplete='family-name' required maxLength={50} />
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <label htmlFor='email'>Alamat email *</label>
              <input name='email' type='email' id='email' placeholder='email@anda.com' autoComplete='email' required maxLength={200} />
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <label htmlFor='phone'>WhatsApp / Telepon</label>
              <input name='phone' type='tel' id='phone' placeholder='+62 ...' autoComplete='tel' maxLength={30} />
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <label htmlFor='projectType'>Jenis proyek *</label>
              <select name='projectType' id='projectType' required defaultValue=''>
                <option value='' disabled>
                  Pilih jenis proyek
                </option>
                {PROJECT_TYPES.map((type) => (
                  <option key={type}>{type}</option>
                ))}
              </select>
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <label htmlFor='budget'>Perkiraan anggaran</label>
              <select name='budget' id='budget' defaultValue=''>
                <option value=''>Pilih kisaran</option>
                {BUDGET_RANGES.map((range) => (
                  <option key={range}>{range}</option>
                ))}
              </select>
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <label htmlFor='message'>Pesan</label>
              <textarea name='message' id='message' rows={4} placeholder='Lokasi, luas lahan, dan kebutuhan anda' maxLength={5000} />
            </div>
            <div className={styles.full} ref={captcha} />
            {error && (
              <p className={`${styles.error} ${styles.full}`} role='alert'>
                {error}
              </p>
            )}
            <button className={`${styles.submit} ${styles.full}`} disabled={isSending}>
              {isSending ? "Mengirim..." : "Kirim"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;

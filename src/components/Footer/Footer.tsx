import React from "react";

import styles from "./Footer.module.css";
import Image from "next/image";
import SocialIcon from "../SocialIcon";

// TODO: update logo
function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className={styles.footer}>
      <div className={styles["footer-wrapper"]} data-fade>
        <div className={styles["column"]}>
          <div className={styles["footer__logo"]}>
            <Image src='/logo.png' width={917} height={342} alt='SGN Studio' sizes='160px' />
          </div>
          <div className={styles["footer__text"]}>
            <p>Arsitektur dan Interior</p>
            <p>© {year} SGN Studio</p>
          </div>
        </div>
        <div className={`${styles["column"]} ${styles["column--wider"]}`}>
          <p className='h4'>Alamat</p>
          <p>Jalan Pidada Tengah Gang 2 No. 1 Denpasar Utara </p>
        </div>
        <div className={styles["column"]}>
          <p className='h4'>Kontak</p>
          <p>
            <a href='https://wa.me/6281239361110' target='_blank' rel='noopener noreferrer'>
              TEL. +62 812 393 61110
            </a>
          </p>
          <SocialIcon />
        </div>
      </div>
    </footer>
  );
}

export default Footer;

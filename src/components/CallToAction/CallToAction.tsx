import Image from "next/image";
import React from "react";

import styles from "./CallToAction.module.css";

// TODO: update the heading content and phone number
function CallToAction() {
  return (
    <div className={styles.cta}>
      <Image src='/cta.jpg' alt='Banner' width={1920} height={480} className={styles["cta-image"]} />
      <div className='section'>
        <div className={styles["cta-wrapper"]} data-fade>
          <div className={styles["cta-text"]}>
            <h2>Butuh konsultasi dahulu ?</h2>
            <p> Hubungi kami kapan saja, kami siap membantu</p>
          </div>
          <a className={`${styles["cta-cta"]} btn`} href='/#contact'>
            Hubungi Kami
          </a>
        </div>
      </div>
    </div>
  );
}

export default CallToAction;

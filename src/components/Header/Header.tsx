"use client";
import Image from "next/image";
import React, { useRef, useEffect, useState } from "react";

import styles from "./Header.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

// TODO: Update the logo, navigation
function Header() {
  const headerNav = useRef<HTMLElement>(null);
  const headerToggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  // only the home page has a dark banner behind the header
  const isSolid = usePathname() !== "/" || isScrolled;
  useEffect(() => {
    const handleClick = () => {
      if (!headerNav.current && !headerToggle.current) {
        return;
      }

      let isExpanded = headerToggle.current?.getAttribute("aria-expanded");

      if (isExpanded === "false") {
        headerToggle.current?.setAttribute("aria-expanded", "true");
        headerNav.current?.setAttribute("data-visible", "true");
      } else {
        headerToggle.current?.setAttribute("aria-expanded", "false");
        headerNav.current?.setAttribute("data-visible", "false");
      }
    };

    headerToggle.current?.addEventListener("click", handleClick);

    return () => {
      headerToggle.current?.removeEventListener("click", handleClick);
    };
  }, []);

  useEffect(() => {
    // the page can open already scrolled, e.g. at /#contact
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // links jump within the same page, so the mobile menu has to be closed by hand
  const closeMenu = () => {
    headerToggle.current?.setAttribute("aria-expanded", "false");
    headerNav.current?.setAttribute("data-visible", "false");
  };

  const handleScroll = () => {
    if (!header.current) {
      return;
    }

    if (window.scrollY > 0) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  return (
    <header className={`${styles["header"]} ${isSolid ? styles["scrolled"] : ""} header`} ref={header}>
      <div className={styles["header__wrapper"]}>
        <div className={styles["header__logo"]}>
          <Link href='/'>
            <Image src='/logo.png' width={917} height={342} alt='SGN Studio' sizes='96px' priority />
          </Link>
        </div>
        <button className={styles["header__toggle"]} aria-controls='header__nav' aria-expanded='false' ref={headerToggle}>
          <span className={styles["sr-only"]}>Menu</span>
          <span className={styles["open"]}>
            <svg xmlns='http://www.w3.org/2000/svg' width={144} height={144} viewBox='0 0 48 48'>
              <g fill='none' stroke='#000' strokeLinecap='round' strokeLinejoin='round' strokeWidth={4}>
                <path d='M7.94971 11.9497H39.9497'></path>
                <path d='M7.94971 23.9497H39.9497'></path>
                <path d='M7.94971 35.9497H39.9497'></path>
              </g>
            </svg>
          </span>
          <span className={styles["close"]}>
            <svg xmlns='http://www.w3.org/2000/svg' width='1em' height='1em' viewBox='0 0 24 24'>
              <g fill='none' fillRule='evenodd'>
                <path d='M24 0v24H0V0zM12.593 23.258l-.011.002l-.071.035l-.02.004l-.014-.004l-.071-.035c-.01-.004-.019-.001-.024.005l-.004.01l-.017.428l.005.02l.01.013l.104.074l.015.004l.012-.004l.104-.074l.012-.016l.004-.017l-.017-.427c-.002-.01-.009-.017-.017-.018m.265-.113l-.013.002l-.185.093l-.01.01l-.003.011l.018.43l.005.012l.008.007l.201.093c.012.004.023 0 .029-.008l.004-.014l-.034-.614c-.003-.012-.01-.02-.02-.022m-.715.002a.023.023 0 0 0-.027.006l-.006.014l-.034.614c0 .012.007.02.017.024l.015-.002l.201-.093l.01-.008l.004-.011l.017-.43l-.003-.012l-.01-.01z' />
                <path fill='black' d='m12 14.122l5.303 5.303a1.5 1.5 0 0 0 2.122-2.122L14.12 12l5.304-5.303a1.5 1.5 0 1 0-2.122-2.121L12 9.879L6.697 4.576a1.5 1.5 0 1 0-2.122 2.12L9.88 12l-5.304 5.304a1.5 1.5 0 1 0 2.122 2.12z' />
              </g>
            </svg>
          </span>
        </button>
        <nav className={styles["nav"]} data-visible='false' ref={headerNav} onClick={closeMenu}>
          <ul className={styles["header__nav"]}>
            <li className={styles["nav__item"]}>
              <Link href='/about' className={`${styles["nav__link"]} nav__link`}>
                Tentang Kami
              </Link>
            </li>
            <li className={styles["nav__item"]}>
              <a href='/#portfolio' className={`${styles["nav__link"]} nav__link`}>
                Portfolio
              </a>
            </li>
            <li className={styles["nav__item"]}>
              <Link href='/projects' className={`${styles["nav__link"]} nav__link`}>
                Studi Kasus
              </Link>
            </li>
            <li className={styles["nav__item"]}>
              <a href='/#contact' className={`${styles["nav__link"]} nav__link`}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;

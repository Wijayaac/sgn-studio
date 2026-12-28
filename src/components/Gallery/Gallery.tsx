"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

import styles from "./Gallery.module.css";
import type { ProjectImage } from "@/app/lib/projects";

// Masonry of photos that open in a full screen lightbox.
function Gallery({ images }: { images: ProjectImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number }>();
  const [active, setActive] = useState<number | null>(null);
  const isOpen = active !== null;
  const image = isOpen ? images[active] : undefined;

  // the dialog element handles Escape and keeps focus inside itself
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => dialog.current?.close();
  const step = (by: number) => setActive((current) => (current === null ? null : (current + by + images.length) % images.length));

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") step(-1);
    if (event.key === "ArrowRight") step(1);
  };

  const handleTouchStart = (event: React.TouchEvent) => {
    // two fingers is a pinch zoom, not a swipe
    const { clientX: x, clientY: y } = event.touches[0];
    touch.current = event.touches.length === 1 ? { x, y } : undefined;
  };

  const handleTouchEnd = (event: React.TouchEvent) => {
    const start = touch.current;
    touch.current = undefined;
    // when zoomed in, dragging pans the photo
    if (!start || (window.visualViewport?.scale ?? 1) > 1.01) {
      return;
    }
    const x = event.changedTouches[0].clientX - start.x;
    const y = event.changedTouches[0].clientY - start.y;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) {
      step(x < 0 ? 1 : -1);
    }
  };

  return (
    <>
      <div className={styles.gallery}>
        {images.map((item, position) => (
          <button key={item.src} type='button' className={styles.thumb} aria-label={`Perbesar gambar: ${item.alt}`} onClick={() => setActive(position)} data-fade>
            <Image src={item.src} width={item.width} height={item.height} alt={item.alt} sizes='(max-width: 992px) 100vw, 430px' priority={position === 0} />
          </button>
        ))}
      </div>

      <dialog ref={dialog} className={styles.lightbox} aria-label='Galeri gambar' onClose={() => setActive(null)} onKeyDown={handleKeyDown}>
        {image && (
          <>
            <div className={styles.bar}>
              <span aria-live='polite'>
                {active! + 1} / {images.length}
              </span>
              <button type='button' className={styles.control} onClick={close} aria-label='Tutup'>
                &times;
              </button>
            </div>
            {/* tapping the dark area around the photo closes the lightbox */}
            <div className={styles.stage} onClick={(event) => event.target === event.currentTarget && close()} onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
              {/* the original file, so zooming in stays sharp */}
              <Image key={image.src} src={image.src} width={image.width} height={image.height} alt={image.alt} unoptimized />
            </div>
            {images.length > 1 && (
              <div className={styles.nav}>
                <button type='button' className={styles.control} onClick={() => step(-1)} aria-label='Gambar sebelumnya'>
                  &lsaquo;
                </button>
                <button type='button' className={styles.control} onClick={() => step(1)} aria-label='Gambar berikutnya'>
                  &rsaquo;
                </button>
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}

export default Gallery;

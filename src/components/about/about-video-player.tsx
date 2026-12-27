"use client";

import { useRef } from "react";
import styles from "./about-video.module.css";

export function AboutVideoPlayer({
  label,
  closeLabel,
  source,
  poster,
}: {
  label: string;
  closeLabel: string;
  source?: string;
  poster: string;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        aria-label={label}
        className={styles.play}
        onClick={() => dialogRef.current?.showModal()}
        ref={triggerRef}
        type="button"
      >
        <span aria-hidden="true">▶</span>
      </button>
      <dialog
        aria-label={label}
        className={styles.dialog}
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current?.close();
        }}
        ref={dialogRef}
      >
        <button aria-label={closeLabel} className={styles.close} onClick={() => dialogRef.current?.close()} type="button">×</button>
        <video aria-label={label} className={styles.video} controls playsInline poster={poster}>
          {source && <source src={source} />}
        </video>
      </dialog>
    </>
  );
}

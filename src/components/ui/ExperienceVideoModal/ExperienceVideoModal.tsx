"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { Pause, Play, RotateCcw, Volume2, VolumeX, X } from "lucide-react";
import { experienceVideo } from "@/data/site-content";
import { easePremium, useReducedMotionSafe } from "@/lib/animations";
import { scrollToId } from "@/lib/scroll";
import styles from "./ExperienceVideoModal.module.css";

interface ExperienceVideoModalProps {
  open: boolean;
  onClose: () => void;
}

const FOCUSABLE =
  'button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Full-screen cinematic player for the brand film. Deliberately not a stock
 * `<video controls>`: minimal custom chrome over a dark room, then an end
 * card inviting the booking enquiry.
 *
 * The source lives in `experienceVideo` so the clip can be replaced without
 * touching this component.
 */
export default function ExperienceVideoModal({ open, onClose }: ExperienceVideoModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotionSafe();

  // Lock background scrolling, matching the existing lightbox convention.
  useEffect(() => {
    if (!open) return;
    document.documentElement.classList.add("lightbox-open");
    return () => document.documentElement.classList.remove("lightbox-open");
  }, [open]);

  // Escape to close, plus a focus trap inside the dialog.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.45, ease: easePremium }}
          // Only a press that both starts and ends on the backdrop closes —
          // never one that began on the video or its controls.
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={experienceVideo.title}
            className={styles.dialog}
            initial={{ opacity: 0, scale: reduce ? 1 : 0.965 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.985 }}
            transition={{ duration: reduce ? 0 : 0.55, ease: easePremium }}
          >
            {/* Mounts fresh on each open, so playback state starts clean
                without resetting it from an effect. */}
            <VideoStage onClose={onClose} closeRef={closeRef} reduce={reduce} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface VideoStageProps {
  onClose: () => void;
  closeRef: RefObject<HTMLButtonElement | null>;
  reduce: boolean;
}

function VideoStage({ onClose, closeRef, reduce }: VideoStageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);
  // A motion value, not state: `timeupdate` fires several times a second and
  // must not re-render the dialog on each tick.
  const progress = useMotionValue(0);

  // Start muted — the only way browsers permit autoplay — and make sure
  // playback stops while the dialog is still animating out.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => {
      /* Autoplay refused; the visitor can press play. */
    });
    return () => video.pause();
  }, []);

  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setFailed(true));
    else video.pause();
  }, []);

  const toggleMuted = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }, []);

  const replay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    setEnded(false);
    video.currentTime = 0;
    video.play().catch(() => setFailed(true));
  }, []);

  const bookNow = useCallback(() => {
    onClose();
    // Let the closing transition start before the page scrolls.
    window.setTimeout(() => scrollToId(experienceVideo.endCta.href.slice(1)), 120);
  }, [onClose]);

  return (
    <>
      <button
        ref={closeRef}
        type="button"
        className={styles.close}
        onClick={onClose}
        aria-label="Close video"
      >
        <X size={20} aria-hidden />
      </button>

      <div className={styles.frame}>
        <video
          ref={videoRef}
          className={styles.video}
          src={experienceVideo.src}
          poster={experienceVideo.poster}
          playsInline
          preload="auto"
          onTimeUpdate={(event) => {
            const el = event.currentTarget;
            if (el.duration) progress.set(el.currentTime / el.duration);
          }}
          onEnded={() => setEnded(true)}
          onError={() => setFailed(true)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />

        {failed && (
          <div className={styles.failure} role="alert">
            <p>This video could not be played right now.</p>
            <button type="button" className={styles.endCta} onClick={bookNow}>
              {experienceVideo.endCta.label}
            </button>
          </div>
        )}

        <AnimatePresence>
          {ended && !failed && (
            <motion.div
              className={styles.endCard}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: easePremium }}
            >
              <p className={styles.endTitle}>{experienceVideo.endTitle}</p>
              <div className={styles.endActions}>
                <button type="button" className={styles.endCta} onClick={bookNow}>
                  {experienceVideo.endCta.label}
                </button>
                <button type="button" className={styles.endReplay} onClick={replay}>
                  <RotateCcw size={16} aria-hidden />
                  {experienceVideo.replayLabel}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!ended && !failed && (
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.controlButton}
            onClick={togglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
          >
            {playing ? <Pause size={17} aria-hidden /> : <Play size={17} aria-hidden />}
          </button>

          <div className={styles.progressTrack} aria-hidden>
            <motion.span className={styles.progressFill} style={{ scaleX: progress }} />
          </div>

          <button
            type="button"
            className={styles.controlButton}
            onClick={toggleMuted}
            aria-label={muted ? "Unmute video" : "Mute video"}
            aria-pressed={!muted}
          >
            {muted ? <VolumeX size={17} aria-hidden /> : <Volume2 size={17} aria-hidden />}
          </button>
        </div>
      )}
    </>
  );
}

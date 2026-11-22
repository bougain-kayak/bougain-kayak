import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import styles from "./Contact.module.css";

interface BookingChannelProps {
  icon: ReactNode;
  label: string;
  hint: string;
  /** Empty while the destination has not been supplied yet. */
  href: string;
  /** The WhatsApp row leads; Instagram is the quieter alternative. */
  variant: "primary" | "secondary";
}

/**
 * One way to start a booking conversation. With no destination configured
 * the row stays on the page but stops being a link — the visitor can still
 * see which channels exist, which is more useful than a link to nowhere.
 */
export default function BookingChannel({
  icon,
  label,
  hint,
  href,
  variant,
}: BookingChannelProps) {
  const className = `${styles.channel} ${styles[variant]}`;
  const body = (
    <>
      <span className={styles.channelIcon}>{icon}</span>
      <span className={styles.channelText}>
        <span className={styles.channelLabel}>{label}</span>
        <span className={styles.channelHint}>{href ? hint : "Coming soon"}</span>
      </span>
      <ArrowUpRight size={18} className={styles.channelArrow} aria-hidden />
    </>
  );

  if (!href) {
    return (
      <span className={`${className} ${styles.channelDisabled}`} aria-disabled="true">
        {body}
      </span>
    );
  }

  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {body}
    </a>
  );
}

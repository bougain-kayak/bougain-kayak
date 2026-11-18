import styles from "./ChapterLabel.module.css";

interface ChapterLabelProps {
  number: string;
  children: string;
  /** For dark and logo-pink backgrounds. */
  light?: boolean;
  className?: string;
}

/** The slate at the top of a chapter: its number, a rule, and its name. */
export default function ChapterLabel({
  number,
  children,
  light = false,
  className = "",
}: ChapterLabelProps) {
  return (
    <p className={`${styles.label} ${light ? styles.light : ""} ${className}`}>
      <span className={styles.number}>{number}</span>
      <span className={styles.rule} aria-hidden />
      <span>{children}</span>
    </p>
  );
}

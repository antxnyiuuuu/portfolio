import type { ReactNode } from "react";
import { revealAt } from "./reveal";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}

export function Section({ id, index, title, children }: SectionProps) {
  const headingId = `${id}-titulo`;

  return (
    <section id={id} aria-labelledby={headingId} className={`container ${styles.section}`}>
      <header className={styles.label} {...revealAt(0)}>
        <span className={styles.index}>{index}</span>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

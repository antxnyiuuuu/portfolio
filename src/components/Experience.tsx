import { experience } from "@/content/profile";
import { revealAt } from "./reveal";
import { Section } from "./Section";
import styles from "./Experience.module.css";

export function Experience() {
  const { company, title, period, location, summary, assignment } = experience;

  return (
    <Section id="experiencia" index="01" title="Experiencia">
      <article>
        <header className={styles.header} {...revealAt(60)}>
          <p className={styles.company}>{company}</p>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.meta}>
            <time>{period}</time> · {location}
          </p>
        </header>

        <p className={styles.summary} {...revealAt(120)}>
          {summary}
        </p>

        <h4 className={styles.assignment} {...revealAt(0)}>
          {assignment.name}
        </h4>

        <ol className={styles.highlights}>
          {assignment.highlights.map((highlight, index) => (
            <li key={highlight} className={styles.highlight} {...revealAt((index % 2) * 70)}>
              <span className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
              <p>{highlight}</p>
            </li>
          ))}
        </ol>
      </article>
    </Section>
  );
}

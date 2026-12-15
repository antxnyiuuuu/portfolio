import { community, education, type Milestone } from "@/content/profile";
import { revealAt } from "./reveal";
import { Section } from "./Section";
import styles from "./Education.module.css";

interface TimelineProps {
  heading: string;
  milestones: Milestone[];
}

function Timeline({ heading, milestones }: TimelineProps) {
  return (
    <div className={styles.timeline}>
      <h3 className={styles.heading}>{heading}</h3>
      <ol>
        {milestones.map((milestone) => (
          <li key={milestone.title} className={styles.entry} {...revealAt(0)}>
            <p className={styles.period}>{milestone.period}</p>
            <div>
              <p className={styles.title}>{milestone.title}</p>
              <p className={styles.institution}>{milestone.institution}</p>
              <p className={styles.detail}>{milestone.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Education() {
  return (
    <Section id="formacion" index="04" title="Formación">
      <Timeline heading="Estudios y certificaciones" milestones={education} />
      <Timeline heading="Comunidad" milestones={community} />
    </Section>
  );
}

import { skills } from "@/content/profile";
import { revealAt } from "./reveal";
import { Section } from "./Section";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <Section id="habilidades" index="03" title="Habilidades">
      <dl className={styles.list}>
        {skills.map((group) => (
          <div key={group.name} className={styles.row} {...revealAt(0)}>
            <dt className={styles.group}>{group.name}</dt>
            <dd className={styles.items}>
              {group.items.map((item) => (
                <span key={item} className={styles.item}>
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

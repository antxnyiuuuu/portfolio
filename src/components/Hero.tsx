import { metrics, profile } from "@/content/profile";
import { ArrowIcon } from "./ArrowIcon";
import { revealAt } from "./reveal";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="inicio" className={`container ${styles.hero}`}>
      <p className={styles.eyebrow} {...revealAt(0)}>
        Portafolio · {profile.location}
      </p>

      <h1 className={styles.title} {...revealAt(60)}>
        {profile.name}
      </h1>

      <p className={styles.role} {...revealAt(140)}>
        {profile.role} <em>para sistemas financieros</em>
      </p>

      <p className={styles.intro} {...revealAt(200)}>
        {profile.intro}
      </p>

      <div className={styles.actions} {...revealAt(260)}>
        <a href={`mailto:${profile.email}`} className={styles.primary}>
          Escríbeme
        </a>
        {Object.values(profile.links).map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={styles.secondary}
            target="_blank"
            rel="noreferrer"
          >
            {link.label}
            <ArrowIcon className={styles.arrow} />
          </a>
        ))}
      </div>

      <dl className={styles.metrics}>
        {metrics.map((metric, index) => (
          <div key={metric.label} className={styles.metric} {...revealAt(320 + index * 70)}>
            <dt className={styles.metricLabel}>{metric.label}</dt>
            <dd className={styles.metricValue}>{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

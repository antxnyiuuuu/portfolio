import { profile } from "@/content/profile";
import { ArrowIcon } from "./ArrowIcon";
import { revealAt } from "./reveal";
import styles from "./Contact.module.css";

export function Contact() {
  return (
    <footer id="contacto" className={`container ${styles.contact}`}>
      <p className={styles.eyebrow} {...revealAt(0)}>
        05 · Contacto
      </p>
      <h2 className={styles.title} {...revealAt(60)}>
        ¿Construimos algo <em>juntos</em>?
      </h2>
      <a href={`mailto:${profile.email}`} className={styles.email} {...revealAt(120)}>
        {profile.email}
      </a>

      <div className={styles.bottom}>
        <ul className={styles.links}>
          {Object.values(profile.links).map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link} target="_blank" rel="noreferrer">
                {link.label}
                <ArrowIcon className={styles.arrow} />
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.legal}>
          © {profile.name} · {profile.location}
        </p>
      </div>
    </footer>
  );
}

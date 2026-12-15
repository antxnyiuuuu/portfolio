import { navigation, profile } from "@/content/profile";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#inicio" className={styles.brand} aria-label="Ir al inicio">
          <span className={styles.monogram}>AC</span>
          <span className={styles.name}>{profile.name}</span>
        </a>
        <nav aria-label="Secciones">
          <ul className={styles.nav}>
            {navigation.map((item) => (
              <li key={item.href}>
                <a href={item.href} className={styles.link}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

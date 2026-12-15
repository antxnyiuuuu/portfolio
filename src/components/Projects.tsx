import { projects, type Project } from "@/content/profile";
import { ArrowIcon } from "./ArrowIcon";
import { revealAt } from "./reveal";
import { Section } from "./Section";
import styles from "./Projects.module.css";

function ProjectContent({ project }: { project: Project }) {
  return (
    <>
      <p className={styles.context}>
        {project.context}
        {project.href && <ArrowIcon className={styles.arrow} />}
      </p>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.description}>{project.description}</p>
      <ul className={styles.stack} aria-label="Tecnologías">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>
    </>
  );
}

export function Projects() {
  return (
    <Section id="proyectos" index="02" title="Proyectos">
      <ul className={styles.grid}>
        {projects.map((project, index) => (
          <li key={project.name} {...revealAt((index % 2) * 80)}>
            {project.href ? (
              <a
                href={project.href}
                className={`${styles.card} ${styles.linked}`}
                target="_blank"
                rel="noreferrer"
              >
                <ProjectContent project={project} />
              </a>
            ) : (
              <div className={styles.card}>
                <ProjectContent project={project} />
              </div>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

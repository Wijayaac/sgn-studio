import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import { PROJECTS } from "@/app/lib/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Proyek | SGN Studio",
  description: "Studi kasus proyek arsitektur SGN Studio di Bali: guest house, rumah tinggal, dan rumah makan.",
};

export default function Projects() {
  return (
    <main className={`section ${styles["projects"]}`}>
      <h1 className='h2'>Studi Kasus Proyek</h1>
      <p className={styles["projects__lead"]}>Proyek yang kami rancang di Bali, lengkap dengan konsep dan gambar desainnya.</p>
      <ul className={styles["projects__grid"]}>
        {PROJECTS.map((project, index) => (
          <li key={project.slug} data-fade>
            <Link className={styles["projects__card"]} href={`/projects/${project.slug}`}>
              <span className={styles["projects__cover"]}>
                <Image src={project.cover.src} alt={project.cover.alt} fill sizes='(max-width: 992px) 100vw, 640px' priority={index < 2} />
              </span>
              <span className={styles["projects__meta"]}>
                {project.year} · {project.location}
              </span>
              <span className='h4'>{project.name}</span>
              <span className={styles["projects__type"]}>{project.type}</span>
            </Link>
          </li>
        ))}
      </ul>
      <FadeIn />
    </main>
  );
}

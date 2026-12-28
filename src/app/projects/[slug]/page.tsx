import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CallToAction from "@/components/CallToAction";
import FadeIn from "@/components/FadeIn";
import Gallery from "@/components/Gallery";
import { PROJECTS } from "@/app/lib/projects";
import styles from "./page.module.css";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = PROJECTS.find(({ slug }) => slug === params.slug);
  if (!project) {
    return {};
  }
  return {
    title: `${project.name} | SGN Studio`,
    description: `${project.type} di ${project.location}, ${project.year}. Studi kasus proyek SGN Studio.`,
  };
}

export default function ProjectDetail({ params }: Props) {
  const index = PROJECTS.findIndex(({ slug }) => slug === params.slug);
  const project = PROJECTS[index];
  if (!project) {
    notFound();
  }
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main>
      <div className={`section ${styles["project"]}`}>
        <Link className={styles["project__back"]} href='/projects'>
          Semua proyek
        </Link>
        <h1 className='h2'>{project.name}</h1>
        <dl className={styles["project__facts"]}>
          <div>
            <dt>Tahun</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Lokasi</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Tipe</dt>
            <dd>{project.type}</dd>
          </div>
        </dl>

        {project.sections.length > 0 && (
          <div className={styles["project__sections"]}>
            {project.sections.map((section) => (
              <section key={section.title} data-fade>
                <h2 className='h4'>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.list && (
                  <ul>
                    {section.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        )}

        <Gallery images={project.images} />

        <div className={styles["project__footer"]}>
          <Link className={`btn ${styles["project__next"]}`} href={`/projects/${next.slug}`}>
            Proyek berikutnya: {next.name}
          </Link>
        </div>
      </div>
      <CallToAction />
      {/* the key re-runs the fade when moving from one project to the next */}
      <FadeIn key={project.slug} />
    </main>
  );
}

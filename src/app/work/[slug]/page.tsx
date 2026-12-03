import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.description, openGraph: { images: [p.cover] } };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <main className="project-page">
      <header className="pp-hero">
        <Reveal>
          <Link href="/#work" className="pp-back">
            ← All work
          </Link>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="pp-kicker">
            <span className="project-index">0{i + 1}</span> {p.category} · {p.year}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="pp-title">{p.title}</h1>
        </Reveal>
        <Reveal delay={0.15} className="pp-intro">
          <p>{p.description}</p>
          <dl className="pp-facts">
            <div>
              <dt>Tools</dt>
              <dd>{p.tools.join(", ")}</dd>
            </div>
            <div>
              <dt>Pieces</dt>
              <dd>{p.pieces.length}</dd>
            </div>
            <div>
              <dt>Source</dt>
              <dd>
                <a href={p.behance} target="_blank" rel="noopener noreferrer">
                  Behance ↗
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
      </header>

      <div className="sheet pp-sheet">
        <section className="section">
          <Gallery pieces={p.pieces} title={p.title} masonry={p.category !== "Social"} />
        </section>

        <Link href={`/work/${next.slug}`} className="next-project">
          <span className="ci-label">Next project</span>
          <span className="next-title">
            {next.title} <span aria-hidden>→</span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={next.cover} alt="" loading="lazy" />
        </Link>
      </div>
    </main>
  );
}

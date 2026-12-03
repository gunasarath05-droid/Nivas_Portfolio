import { Hero } from "@/components/Hero";
import { ScrollText } from "@/components/ScrollText";
import { WorkRail } from "@/components/WorkRail";
import { ImageRows } from "@/components/ImageRows";
import { Services } from "@/components/Services";
import { Timeline } from "@/components/Timeline";
import { ContactHeadline, CopyEmail } from "@/components/Contact";
import { Reveal } from "@/components/Reveal";
import { certificate, education, languages, photoThumbs, profile, projects, services, ticker, tools } from "@/lib/data";

export default function Home() {
  const rowTop = projects[0].pieces.map((p) => p.src);
  const rowBottom = [...photoThumbs, ...projects[1].pieces.slice(0, 4).map((p) => p.src)];

  return (
    <main>
      <Hero />

      <section className="intro">
        <span className="eyebrow">Hello, I’m Nivas</span>
        <ScrollText
          className="intro-text"
          text="I’m a graphic designer who turns ideas into *clear,* *bold* visuals. Social posts, logos, packaging and photography, all built on *typography,* *colour* and a brand that stays consistent everywhere it shows up."
        />
      </section>

      <div className="ticker" aria-hidden>
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <span key={k} className="ticker-run">
              {ticker.map((t) => (
                <span key={t + k}>
                  {t}
                  <i>✦</i>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <WorkRail />

      <ImageRows top={rowTop} bottom={rowBottom} />

      <section id="services" className="section">
        <Reveal className="section-head">
          <span className="eyebrow">What I do</span>
          <h2 className="section-title">
            Three things, <em>done well</em>
          </h2>
        </Reveal>
        <Services services={services} />
      </section>

      <section id="about" className="section about">
        <div className="about-grid">
          <div className="about-left">
            <Reveal>
              <span className="eyebrow">About</span>
              <h2 className="section-title">
                Learning fast, <em>designing faster</em>
              </h2>
              <p className="about-body">{profile.summary}</p>
            </Reveal>

            <Reveal className="tool-grid" delay={0.1}>
              {tools.map((t) => (
                <div className="tool" key={t.short}>
                  <span className={`tool-badge ${t.tone}`}>{t.short}</span>
                  <span>{t.name}</span>
                </div>
              ))}
            </Reveal>

            <Reveal className="mini-cards" delay={0.15}>
              <div className="mini">
                <span className="ci-label">Certificate</span>
                <b>{certificate.title}</b>
                <span>{certificate.place}</span>
              </div>
              <div className="mini">
                <span className="ci-label">Languages</span>
                <b>{languages.join(" · ")}</b>
              </div>
            </Reveal>
          </div>

          <div className="about-right">
            <span className="eyebrow">Education</span>
            <Timeline entries={education} />
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <span className="eyebrow">Contact</span>
        <ContactHeadline />
        <Reveal className="contact-links" delay={0.1}>
          <CopyEmail />
          <a className="contact-item" href={profile.phoneHref}>
            <span className="ci-label">Phone</span>
            <span className="ci-value">{profile.phone}</span>
          </a>
          <a className="contact-item" href={profile.behance} target="_blank" rel="noopener noreferrer">
            <span className="ci-label">Behance</span>
            <span className="ci-value">behance.net/Nivas2014 ↗</span>
          </a>
        </Reveal>
      </section>

      <footer className="foot">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Graphic Designer · {profile.location}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}

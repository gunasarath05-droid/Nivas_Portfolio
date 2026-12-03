import { Hero } from "@/components/Hero";
import { Work } from "@/components/Work";
import { Reveal } from "@/components/Reveal";
import { CopyEmail, ExploreLink } from "@/components/Contact";
import { certificate, education, languages, profile, projects, services, ticker, tools } from "@/lib/data";

function Sign({ children, meta }: { children: React.ReactNode; meta?: string }) {
  return (
    <Reveal className="sign-row">
      <span className="street-sign">{children}</span>
      <span className="sign-rule" />
      {meta && <span className="sign-meta">{meta}</span>}
    </Reveal>
  );
}

export default function Home() {
  const pieces = projects.reduce((n, p) => n + p.pieces.length, 0);

  return (
    <main>
      <Hero />

      <div className="sheet">
        {/* Times Square style LED ticker */}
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

        <section id="work" className="section">
          <Sign meta={`${pieces} pieces · Behance`}>Selected Work</Sign>
          <Work />
        </section>

        <section id="about" className="section">
          <Sign>About</Sign>
          <div className="about-grid">
            <div className="about-copy">
              <Reveal>
                <p className="about-big">
                  Grounded in the fundamentals: <em>typography</em>, <em>colour</em>, <em>composition</em> and{" "}
                  <em>brand consistency</em>.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="about-body">{profile.summary}</p>
                <p className="about-body">I learn fast, communicate clearly, and love solving visual problems as part of a team.</p>
              </Reveal>
              <Reveal delay={0.15} className="stats">
                <div>
                  <b>10</b>
                  <span>Behance projects</span>
                </div>
                <div>
                  <b>{tools.length}</b>
                  <span>Design tools</span>
                </div>
                <div>
                  <b>{languages.length}</b>
                  <span>Languages</span>
                </div>
              </Reveal>
            </div>

            <div className="cards">
              <Reveal as="article" className="card">
                <h4>What I do</h4>
                {services.map((s) => (
                  <div className="do-group" key={s.tool}>
                    <span className="do-tool">{s.tool}</span>
                    <ul className="chips">
                      {s.items.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Reveal>

              <Reveal as="article" className="card" delay={0.05}>
                <h4>Tools</h4>
                <ul className="tools">
                  {tools.map((t) => (
                    <li key={t.short}>
                      <span className={`tool-badge ${t.tone}`}>{t.short}</span>
                      {t.name}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal as="article" className="card card-wide">
                <h4>Education</h4>
                <ol className="timeline">
                  {education.map((e) => (
                    <li key={e.year}>
                      <span className="tl-year">{e.year}</span>
                      <span className="tl-body">
                        <b>{e.title}</b>
                        {e.place} · {e.note}
                      </span>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal as="article" className="card">
                <h4>Certificate</h4>
                <p className="cert">
                  <b>{certificate.title}</b>
                  {certificate.place}
                </p>
              </Reveal>

              <Reveal as="article" className="card" delay={0.05}>
                <h4>Languages</h4>
                <ul className="chips">
                  {languages.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="contact" className="section contact">
          <Sign>Contact</Sign>
          <Reveal>
            <h2 className="contact-big">
              Let’s make something <em>worth stopping for.</em>
            </h2>
          </Reveal>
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
          <span>
            City:{" "}
            <a href="https://github.com/mrdoob/slop-newyork" target="_blank" rel="noopener noreferrer">
              Slop New York
            </a>{" "}
            (three.js, MIT)
          </span>
          <ExploreLink>Take a drive ↗</ExploreLink>
        </footer>
      </div>
    </main>
  );
}

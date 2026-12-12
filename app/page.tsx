import { CarpetFrame } from "@/components/CarpetFrame";
import {
  DiamondBullet,
  HeirloomIcon,
  KilimDivider,
  KilimEagle,
  KilimMedallion,
} from "@/components/Motifs";
import {
  brand,
  concept,
  experience,
  footer,
  formats,
  heirlooms,
  hero,
  nav,
  why,
} from "@/lib/content";

export default function Home() {
  return (
    <CarpetFrame>
      <header className="site-header">
        <a href="#top" className="logo" aria-label={`${brand.name} — kreu`}>
          <KilimEagle className="logo-eagle" />
          <span>
            <strong>{brand.name}</strong>
            <small>{brand.tagline}</small>
          </span>
        </a>
        <nav aria-label="Navigimi kryesor">
          <ul>
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href}>{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1>
              {hero.title[0]}
              <br />
              <em>{hero.title[1]}</em>
            </h1>
            <p className="lead">{hero.lead}</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={hero.cta.href}>
                {hero.cta.label}
              </a>
              <a className="btn btn-ghost" href={hero.ctaSecondary.href}>
                {hero.ctaSecondary.label}
              </a>
            </div>
          </div>
          <div className="hero-art">
            <KilimMedallion className="medallion" />
          </div>
        </section>

        <KilimDivider />

        <section id="koncepti" className="section concept">
          <h2>{concept.title}</h2>
          <p className="section-lead">{concept.text}</p>
          <dl className="facts">
            {concept.facts.map((f) => (
              <div key={f.label}>
                <dt>{f.value}</dt>
                <dd>{f.label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <KilimDivider />

        <section id="eksperienca" className="section">
          <h2>{experience.title}</h2>
          <ul className="grid grid-2">
            {experience.items.map((it) => (
              <li key={it.title} className="card">
                <DiamondBullet className="card-bullet" />
                <h3>{it.title}</h3>
                <p>{it.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <KilimDivider />

        <section id="formatet" className="section">
          <h2>{formats.title}</h2>
          <ul className="grid grid-3">
            {formats.items.map((f, i) => (
              <li key={f.title} className="format">
                <span className="format-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p className="format-sub">{f.subtitle}</p>
                <p>{f.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <KilimDivider />

        <section id="senduku" className="section chest">
          <h2>{heirlooms.title}</h2>
          <p className="section-lead">{heirlooms.lead}</p>
          <ul className="grid grid-3">
            {heirlooms.items.map((h) => (
              <li key={h.key} className="heirloom">
                <HeirloomIcon name={h.key} className="heirloom-icon" />
                <h3>{h.name}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <KilimDivider />

        <section id="perse" className="section why">
          <h2>{why.title}</h2>
          <ul className="why-list">
            {why.items.map((w) => (
              <li key={w}>
                <DiamondBullet className="why-bullet" />
                {w}
              </li>
            ))}
          </ul>
          <blockquote className="banner">{why.quote}</blockquote>
        </section>
      </main>

      <footer className="site-footer">
        <KilimEagle className="footer-eagle" />
        <p>{footer.note}</p>
      </footer>
    </CarpetFrame>
  );
}

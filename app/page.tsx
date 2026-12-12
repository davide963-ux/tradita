import Link from "next/link";
import { CarpetFrame } from "@/components/CarpetFrame";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  DiamondBullet,
  HeirloomIcon,
  KilimDivider,
  KilimMedallion,
} from "@/components/Motifs";
import {
  concept,
  experience,
  formats,
  heirlooms,
  hero,
  why,
} from "@/lib/content";

export default function Home() {
  return (
    <CarpetFrame>
      <SiteHeader />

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

        <section id="senduku" className="section chest chest-teaser">
          <HeirloomIcon name="qeleshe" className="heirloom-icon" />
          <h2>{heirlooms.title}</h2>
          <p className="section-lead">{heirlooms.teaser}</p>
          <Link className="btn btn-primary" href="/senduku">
            {heirlooms.cta}
          </Link>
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

      <SiteFooter />
    </CarpetFrame>
  );
}

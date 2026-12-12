import type { Metadata } from "next";
import Link from "next/link";
import { CarpetFrame } from "@/components/CarpetFrame";
import { ModelStage } from "@/components/ModelStage";
import { HeirloomIcon, KilimDivider } from "@/components/Motifs";
import { hasModel } from "@/components/models/registry";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { heirlooms, type Heirloom } from "@/lib/content";

export const metadata: Metadata = {
  title: `${heirlooms.title} — MBRESA`,
  description: heirlooms.intro,
};

/**
 * Display case for one object: an interactive 3D model when one is coded
 * (see components/models/registry.ts), otherwise the line icon + "coming soon".
 */
function Vitrine({ item }: { item: Heirloom }) {
  const live = hasModel(item.key);
  return (
    <figure className={`vitrine${live ? " vitrine-live" : ""}`}>
      <div className="vitrine-stage">
        {hasModel(item.key) ? (
          <ModelStage name={item.key} label={item.name} />
        ) : (
          <>
            <HeirloomIcon name={item.key} className="vitrine-icon" />
            <span className="vitrine-badge">{heirlooms.modelPending}</span>
          </>
        )}
      </div>
      <div className="vitrine-plinth" aria-hidden="true" />
      <figcaption className="sr-only">{item.name}</figcaption>
    </figure>
  );
}

export default function SendukuPage() {
  return (
    <CarpetFrame>
      <SiteHeader />

      <main>
        <nav className="breadcrumb" aria-label="Gjurma">
          <Link href="/">Kreu</Link>
          <span aria-hidden="true">◆</span>
          <span aria-current="page">{heirlooms.title}</span>
        </nav>

        <section className="chest chest-hero">
          <h1>{heirlooms.title}</h1>
          <p className="section-lead">{heirlooms.intro}</p>
          <ul className="chest-index">
            {heirlooms.items.map((h) => (
              <li key={h.key}>
                <a href={`#${h.key}`}>
                  <HeirloomIcon name={h.key} />
                  {h.name}
                </a>
              </li>
            ))}
          </ul>
        </section>

        {heirlooms.items.map((item, i) => (
          <div key={item.key}>
            {i > 0 && <KilimDivider />}
            <article id={item.key} className={`exhibit${i % 2 ? " exhibit-flip" : ""}`}>
              <Vitrine item={item} />
              <div className="exhibit-text">
                <span className="format-num">{String(i + 1).padStart(2, "0")}</span>
                <h2>{item.name}</h2>
                <p className="exhibit-sub">{item.text}</p>
                <p>{item.story}</p>
                <dl className="exhibit-meta">
                  <dt>Materiali</dt>
                  <dd>{item.material}</dd>
                </dl>
              </div>
            </article>
          </div>
        ))}

        <p className="back-link">
          <Link className="btn btn-ghost" href="/">
            ← Kthehu në kreu
          </Link>
        </p>
      </main>

      <SiteFooter />
    </CarpetFrame>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { CarpetFrame } from "@/components/CarpetFrame";
import { HeirloomIcon, KilimDivider } from "@/components/Motifs";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { heirlooms, type Heirloom } from "@/lib/content";

export const metadata: Metadata = {
  title: `${heirlooms.title} — MBRESA`,
  description: heirlooms.intro,
};

/**
 * Display case for one object. Without a model it shows the line icon and a
 * "coming soon" badge; with a Sketchfab model it embeds the official viewer.
 */
function Vitrine({ item }: { item: Heirloom }) {
  const { model } = item;
  return (
    <figure className={`vitrine${model ? " vitrine-live" : ""}`}>
      <div className="vitrine-stage">
        {model ? (
          <iframe
            className="vitrine-frame"
            title={`${item.name} — model 3D`}
            // dnt=1: Sketchfab's do-not-track flag; dark UI matches the case.
            src={`https://sketchfab.com/models/${model.id}/embed?ui_theme=dark&dnt=1`}
            loading="lazy"
            allow="autoplay; fullscreen; xr-spatial-tracking"
            allowFullScreen
          />
        ) : (
          <>
            <HeirloomIcon name={item.key} className="vitrine-icon" />
            <span className="vitrine-badge">{heirlooms.modelPending}</span>
          </>
        )}
      </div>
      <div className="vitrine-plinth" aria-hidden="true" />
      {model ? (
        <figcaption className="vitrine-credit">
          Modeli 3D:{" "}
          <a href={model.url} target="_blank" rel="nofollow noopener noreferrer">
            {model.title}
          </a>{" "}
          nga{" "}
          <a href={model.authorUrl} target="_blank" rel="nofollow noopener noreferrer">
            {model.author}
          </a>{" "}
          në Sketchfab
        </figcaption>
      ) : (
        <figcaption className="sr-only">{item.name}</figcaption>
      )}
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

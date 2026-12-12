import Link from "next/link";
import { KilimEagle } from "@/components/Motifs";
import { brand, nav } from "@/lib/content";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="logo" aria-label={`${brand.name} — kreu`}>
        <KilimEagle className="logo-eagle" />
        <span>
          <strong>{brand.name}</strong>
          <small>{brand.tagline}</small>
        </span>
      </Link>
      <nav aria-label="Navigimi kryesor">
        <ul>
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href}>{n.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

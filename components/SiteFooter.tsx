import { KilimEagle } from "@/components/Motifs";
import { footer } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <KilimEagle className="footer-eagle" />
      <p>{footer.note}</p>
    </footer>
  );
}

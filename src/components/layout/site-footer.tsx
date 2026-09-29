import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { navigation } from "@/data/navigation";
import { BrandMark } from "@/components/ui/brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-lead">
        <p className="eyebrow" data-cta-reveal>Website, desain, dan bimbingan web</p>
        <h2 data-cta-reveal>Mulai dari kebutuhanmu.</h2>
        <Link className="text-link on-dark" data-cta-reveal to="/brief">
          Mulai dari brief singkat <ArrowRight size={18} />
        </Link>
      </div>
      <div className="footer-grid">
        <BrandMark />
        <p>
          Studio digital independen untuk pembuatan website, desain digital,
          dan bimbingan project web.
        </p>
        <nav aria-label="Navigasi footer">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="footer-meta">
          Dibuat dengan perhatian oleh Randhu
          <br />
          Indonesia - tersedia secara remote
        </p>
      </div>
    </footer>
  );
}

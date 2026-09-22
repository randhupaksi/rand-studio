import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { navigation } from "@/data/navigation";
import { BrandMark } from "@/components/ui/brand-mark";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-lead">
        <p className="eyebrow" data-cta-reveal>A clearer place for your work</p>
        <h2 data-cta-reveal>Ready when your ideas are?</h2>
        <Link className="text-link on-dark" data-cta-reveal to="/brief">
          Start with a short brief <ArrowRight size={18} />
        </Link>
      </div>
      <div className="footer-grid">
        <BrandMark />
        <p>
          Independent digital product studio for personal websites, portfolios,
          and focused landing pages.
        </p>
        <nav aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="footer-meta">
          Built with care by Randhu
          <br />
          Indonesia - available remotely
        </p>
      </div>
    </footer>
  );
}

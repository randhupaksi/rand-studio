import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="not-found section-pad">
      <span className="eyebrow">404 / Salah arah</span>
      <h1>Halaman ini belum ditemukan</h1>
      <p>Route-nya mungkin sudah berpindah, tetapi studionya masih di sini.</p>
      <Link className="button button-lime" data-cta-reveal to="/">
        Kembali ke Home <ArrowRight size={18} />
      </Link>
    </section>
  );
}

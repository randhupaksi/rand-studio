import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="not-found section-pad flex min-h-[75svh] flex-col items-start justify-center">
      <span className="eyebrow text-lime">404 / Salah arah</span>
      <h1 className="mt-8 mb-4 max-w-[900px] text-[clamp(3.5rem,7vw,7rem)] leading-[.9] tracking-[-.07em]">
        Halaman ini belum ditemukan
      </h1>
      <p className="text-muted">
        Route-nya mungkin sudah berpindah, tetapi studionya masih di sini.
      </p>
      <Link className="button button-lime mt-8" data-cta-reveal to="/">
        Kembali ke Home <ArrowRight size={18} />
      </Link>
    </section>
  )
}

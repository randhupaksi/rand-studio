import { ArrowDownRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { ProductPreview } from "@/components/ui/product-preview";

export function HomeHero() {
  return (
    <section className="home-hero section-pad relative grid min-h-[calc(100svh-78px)] grid-cols-[minmax(0,.95fr)_minmax(380px,.75fr)] items-start gap-[clamp(3rem,6vw,8rem)] overflow-hidden pt-[clamp(5rem,8vh,7rem)] max-[1080px]:grid-cols-1 max-[1080px]:pt-28 max-[1080px]:pb-28 max-[760px]:min-h-0 max-[760px]:pt-[5.5rem]">
      <div className="hero-copy relative z-[2]">
        <p className="eyebrow mb-[2.2rem] text-lime max-[760px]:mb-6" data-hero-reveal>
          Studio digital independen
        </p>
        <h1 className="m-0 max-w-[920px] text-[clamp(3.8rem,7.3vw,8.4rem)] leading-[.94] tracking-[-.045em] [&_span]:block [&_em]:block [&_em]:text-violet-bright max-[760px]:text-[clamp(3.1rem,15vw,5rem)] max-[760px]:leading-[.98] max-[760px]:tracking-[-.035em]" data-hero-reveal>
          <span>Digital ideas</span> <em>Made tangible</em>
        </h1>
        <p className="hero-intro mt-8 mb-0 max-w-[650px] text-[clamp(1rem,1.4vw,1.25rem)] text-muted max-[760px]:mt-6" data-hero-reveal>
          RandStudio membantu mewujudkan website, desain digital, dan project
          web - dengan arah yang jelas, hasil yang rapi, dan proses yang mudah
          dipahami.
        </p>
        <div className="hero-actions mt-8 flex flex-wrap gap-[.8rem] max-[760px]:grid max-[760px]:[&_.button]:w-full" data-hero-reveal>
          <ButtonLink to="/brief">Mulai project</ButtonLink>
          <ButtonLink to="/products" tone="outline">
            Jelajahi RandFolio
          </ButtonLink>
        </div>
      </div>
      <div className="hero-stage relative min-w-0 rotate-[1.4deg] max-[1080px]:mx-auto max-[1080px]:my-8 max-[1080px]:w-[min(720px,90%)] max-[760px]:mt-8 max-[760px]:w-[96%]" data-hero-reveal>
        <div className="stage-label mx-4 mt-0 mb-4 flex justify-between font-mono text-[.72rem] font-semibold leading-[1.2] tracking-[.14em] text-muted uppercase">
          <span>01</span>
          <span>Produk utama</span>
        </div>
        <ProductPreview compact />
        <div className="hero-orbit orbit-a absolute top-[32%] -right-4 z-4 rotate-[-2deg] border border-ink bg-lime px-4 py-3 font-sans text-xs font-semibold leading-none text-ink shadow-[6px_6px_0_var(--ink)] max-[760px]:top-1/4 max-[760px]:-right-[.6rem]">Arah yang jelas</div>
        <div className="hero-orbit orbit-b absolute bottom-[10%] -left-6 z-4 rotate-[3deg] border border-ink bg-blue px-4 py-3 font-sans text-xs font-semibold leading-none text-ink shadow-[6px_6px_0_var(--ink)] max-[760px]:-left-2">Siap menyesuaikan</div>
      </div>
      <a className="scroll-cue absolute bottom-8 left-[max(1.25rem,calc((100vw-1420px)/2))] inline-flex items-center gap-2 text-[.82rem] text-muted no-underline max-[1080px]:hidden" data-hero-reveal href="#why">
        <span>Kenapa ini penting</span>
        <ArrowDownRight size={18} />
      </a>
    </section>
  );
}

import { ButtonLink } from "@/components/ui/button-link";

export function HomeCtaSection() {
  return (
    <section className="closing-cta section-pad coral-section grid grid-cols-[1fr_auto] items-end gap-x-16 gap-y-6 max-[760px]:grid-cols-1">
      <p className="eyebrow col-[1/-1] max-[760px]:col-auto" data-reveal>
        Punya karya yang layak ditampilkan dengan tepat?
      </p>
      <h2 className="m-0 text-[clamp(3.3rem,7vw,7.7rem)] leading-[.95] tracking-[-.05em]" data-reveal>
        Bawa ceritamu
        <br />
        {" "}
        <em>Wujudkan bersama</em>
      </h2>
      <div className="max-[760px]:mt-4">
        <ButtonLink to="/brief" tone="paper" reveal>
          Mulai brief-mu
        </ButtonLink>
        <p className="mt-4 mb-0 max-w-[280px] text-[.83rem]" data-reveal>Brief yang sudah rapi tidak wajib. Cerita yang jujur sudah cukup.</p>
      </div>
    </section>
  );
}

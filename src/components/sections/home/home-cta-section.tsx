import { ButtonLink } from "@/components/ui/button-link";

export function HomeCtaSection() {
  return (
    <section className="closing-cta section-pad coral-section">
      <p className="eyebrow" data-reveal>
        Punya karya yang layak ditampilkan dengan tepat?
      </p>
      <h2 data-reveal>
        Bawa ceritamu
        <br />
        {" "}
        <em>Kita susun bentuk terbaiknya</em>
      </h2>
      <div>
        <ButtonLink to="/brief" tone="paper" reveal>
          Mulai brief-mu
        </ButtonLink>
        <p data-reveal>Brief yang sudah rapi tidak wajib. Cerita yang jujur sudah cukup.</p>
      </div>
    </section>
  );
}

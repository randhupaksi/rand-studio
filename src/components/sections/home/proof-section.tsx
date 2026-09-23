import { ButtonLink } from "@/components/ui/button-link";
import { SectionIntro } from "@/components/ui/section-intro";
import { proofPoints } from "@/data/proof";

export function ProofSection() {
  return (
    <section className="proof-section section-pad paper-section">
      <SectionIntro
        index="05"
        eyebrow="Bukti tanpa drama"
        title={
          <>
            Lihat yang nyata
            <br />
            {" "}
            <em>Pahami cara kerjanya</em>
          </>
        }
        copy="Tidak ada client fiktif atau hasil yang dibesar-besarkan. Kita mulai dari hal yang benar-benar bisa dilihat, dijelajahi, dan dibicarakan."
      />
      <div className="proof-grid">
        {proofPoints.map((point) => (
          <article key={point.label} data-reveal>
            <span>{point.label}</span>
            <h3>{point.value}</h3>
            <p>{point.copy}</p>
          </article>
        ))}
      </div>
      <ButtonLink to="/work" tone="outline" reveal>
        Lihat buktinya
      </ButtonLink>
    </section>
  );
}

import { SectionIntro } from "@/components/ui/section-intro";
import { process } from "@/data/process";

export function ProcessSection() {
  return (
    <section className="process-section section-pad violet-section">
      <SectionIntro
        index="04"
        eyebrow="Proses yang terarah"
        invert
        title={
          <>
            Lebih sedikit ragu
            <br />
            {" "}
            <em>Lebih cepat melangkah</em>
          </>
        }
        copy="Prosesnya membuat setiap keputusan terlihat dan setiap tahap punya alasan yang jelas."
      />
      <div className="process-grid">
        {process.map((step) => (
          <article key={step.number} data-reveal>
            <span>{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

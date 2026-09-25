import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import { faqs } from "@/data/faq";

export function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Pertanyaan, dijawab dengan jelas"
        title={
          <>
            Detail yang penting
            <br />
            {" "}
            <em>sebelum kamu mulai</em>
          </>
        }
        intro="Batas praktis di balik scope, ownership, content, dan launch."
      />
      <section className="faq-section section-pad paper-section">
        <div className="faq-aside">
          <span>01 / FAQ</span>
          <h2>Jawaban yang jelas</h2>
          <p>
            Kalau situasimu berbeda, brief adalah tempat yang tepat untuk
            menambahkan konteks.
          </p>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => (
            <details key={item.question} data-reveal>
              <summary>
                <span>0{index + 1}</span>
                {item.question}
                <span className="faq-icon" aria-hidden="true">
                  +
                </span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="scope-note section-pad coral-section">
        <SectionIntro
          eyebrow="Masih menentukan pilihan?"
          title={
            <>
              Kamu tidak harus memilih
              <br />
              {" "}
              <em>sendirian</em>
            </>
          }
          copy="Ceritakan situasinya, lalu RandStudio akan merekomendasikan titik mulai yang paling masuk akal."
        />
        <ButtonLink to="/brief" tone="paper" reveal>
          Mulai brief
        </ButtonLink>
      </section>
    </>
  );
}

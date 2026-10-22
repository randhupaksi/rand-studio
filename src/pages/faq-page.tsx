import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/button-link'
import { PageHero } from '@/components/ui/page-hero'
import { SectionIntro } from '@/components/ui/section-intro'
import { faqs } from '@/data/faq'

export function FaqPage() {
  return (
    <>
      <PageHero
        className="faq-page-hero"
        eyebrow="Pertanyaan, dijawab dengan jelas"
        title={
          <>
            Biar makin jelas
            <br /> <em>Sebelum mulai</em>
          </>
        }
        intro="Cari tahu apa yang termasuk dalam layanan, bagaimana scope dan biaya dibahas, serta apa yang perlu disiapkan sebelum mulai."
        aside={
          <div className="faq-topic-index" aria-label="Topik pertanyaan">
            <p className="font-mono text-[.68rem] leading-none tracking-[.12em] uppercase">
              Di halaman ini
            </p>
            <span>
              <b>01</b> Layanan &amp; kecocokan
            </span>
            <span>
              <b>02</b> Biaya &amp; kepemilikan
            </span>
            <span>
              <b>03</b> Teknis &amp; proses
            </span>
          </div>
        }
        actions={
          <a className="button button-lime" href="#faq-list">
            Cari jawaban
            <ArrowRight aria-hidden="true" size={18} />
          </a>
        }
      />
      <section
        id="faq-list"
        className="faq-section section-pad paper-section grid grid-cols-[.5fr_1fr] items-start gap-[8vw] max-[760px]:grid-cols-1"
      >
        <div className="faq-aside sticky top-[120px] border border-[var(--paper-line)] p-8 max-[760px]:static">
          <span className="font-mono text-[.7rem] leading-none">01 / FAQ</span>
          <h2 className="mt-20 mb-4 text-5xl tracking-[-.055em] max-[760px]:mt-8 max-[760px]:text-4xl">
            Jawaban yang jelas
          </h2>
          <p className="text-paper-muted">
            Kalau situasimu berbeda, brief adalah tempat yang tepat untuk menambahkan konteks.
          </p>
        </div>
        <div className="faq-list border-t border-[var(--paper-line)]">
          {faqs.map((item, index) => (
            <details
              className="group border-b border-[var(--paper-line)]"
              key={item.question}
              data-reveal
            >
              <summary className="grid cursor-pointer list-none grid-cols-[55px_1fr_auto] items-center gap-4 py-[1.7rem] text-[1.3rem] font-semibold tracking-[-.025em] [&::-webkit-details-marker]:hidden max-[760px]:grid-cols-[36px_1fr_auto] max-[760px]:text-[1.1rem]">
                <span className="font-mono text-[.7rem] leading-none">0{index + 1}</span>
                {item.question}
                <span
                  className="faq-icon font-sans text-[1.8rem] font-light leading-none transition-transform duration-250 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="m-0 max-w-[700px] pb-8 pl-[55px] text-paper-muted max-[760px]:pl-9">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
      <section className="scope-note section-pad coral-section grid grid-cols-[1fr_auto] items-end gap-12 max-[760px]:grid-cols-1">
        <SectionIntro
          eyebrow="Masih menentukan pilihan?"
          title={
            <>
              Pilih arah
              <br /> <em>Bersama kami</em>
            </>
          }
          copy="Ceritakan situasinya, lalu RandStudio akan merekomendasikan titik mulai yang paling masuk akal."
        />
        <ButtonLink to="/brief" tone="paper" reveal>
          Mulai brief
        </ButtonLink>
      </section>
    </>
  )
}

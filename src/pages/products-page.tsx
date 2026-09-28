import { Check, ExternalLink } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { PageHero } from "@/components/ui/page-hero";
import { ProductPreview } from "@/components/ui/product-preview";
import { SectionIntro } from "@/components/ui/section-intro";
import {
  licenseOptions,
  personaDirections,
  randFolioUrl,
} from "@/data/products";

export function ProductsPage() {
  const external = randFolioUrl.startsWith("http");

  return (
    <>
      <PageHero
        eyebrow="Product / RandFolio"
        title={
          <>
            Portfolio personal
            <br />
            {" "}
            <em>Siap jadi milikmu</em>
          </>
        }
        intro="RandFolio adalah produk utama RandStudio: sistem website personal lengkap untuk menampilkan karya, konteks, dan langkah berikutnya yang jelas."
        aside="Ini adalah contoh product yang nyata, bukan case study client yang dibuat-buat."
      />
      <section
        className="product-page-feature section-pad paper-section grid grid-cols-[1.1fr_.75fr] items-center gap-[7vw] max-[1080px]:grid-cols-1"
        id="randfolio"
      >
        <div data-reveal>
          <ProductPreview />
        </div>
        <div className="product-page-copy">
          <p className="eyebrow">Satu sistem, banyak cerita</p>
          <h2 className="my-[1.4rem] text-[clamp(2.5rem,4vw,4.7rem)] leading-[.98] tracking-[-.05em]">Dibuat untuk jadi milikmu</h2>
          <p className="text-paper-muted">
            Strukturnya mendukung freelancer, fresh graduate, dan creative
            professional, sambil menjaga cerita, karya pilihan, dan arah contact
            tetap spesifik untuk setiap orang.
          </p>
          <ul className="mt-8 mb-0 list-none p-0">
            <li className="flex items-center gap-[.65rem] border-b border-[var(--paper-line)] py-3">
              <Check size={18} />
              Homepage personal bergaya editorial
            </li>
            <li className="flex items-center gap-[.65rem] border-b border-[var(--paper-line)] py-3">
              <Check size={18} />
              Route work dan case study
            </li>
            <li className="flex items-center gap-[.65rem] border-b border-[var(--paper-line)] py-3">
              <Check size={18} />
              Navigation dan motion yang responsive
            </li>
            <li className="flex items-center gap-[.65rem] border-b border-[var(--paper-line)] py-3">
              <Check size={18} />
              Alur project brief yang terarah
            </li>
          </ul>
          {external ? (
            <a
              className="button button-outline mt-8"
              data-cta-reveal
              href={randFolioUrl}
              target="_blank"
              rel="noreferrer"
            >
              Lihat product live <ExternalLink size={17} />
            </a>
          ) : (
            <ButtonLink to="/brief" tone="outline" className="mt-8" reveal>
              Tanya tentang RandFolio
            </ButtonLink>
          )}
        </div>
      </section>
      <section className="persona-strip section-pad bg-ink">
        <SectionIntro
          index="01"
          eyebrow="Fleksibel sejak awal"
          copy="Tiga contoh arah untuk ceritamu. Persona ini bersifat ilustratif, bukan profil client."
          invert
          title={
            <>
              Satu fondasi
              <br />
              {" "}
              <em>banyak kemungkinan</em>
            </>
          }
        />
        <div className="persona-grid mt-20 grid grid-cols-3 gap-4 max-[760px]:grid-cols-1">
          {personaDirections.map(({ initials, title, copy }, index) => (
            <article className="rounded-[1.2rem] border border-[var(--line)] p-6" key={initials} data-reveal>
              <span className="font-mono text-[.7rem] leading-none">0{index + 1}</span>
              <div className={`my-6 grid aspect-[.82] place-items-center rounded-t-[50%] rounded-b-2xl font-serif text-[5rem] italic leading-none text-studio-white max-[760px]:max-h-[430px] ${index === 1 ? "bg-[linear-gradient(145deg,var(--blue),var(--ink)_75%)]" : index === 2 ? "bg-[linear-gradient(145deg,var(--pink),var(--ink)_75%)]" : "bg-[linear-gradient(145deg,var(--violet),var(--ink)_75%)]"}`}>{initials}</div>
              <h3 className="m-0 text-[1.7rem]">{title}</h3>
              <p className="text-muted">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="license-section section-pad paper-section">
        <SectionIntro
          index="02"
          eyebrow="Cara menggunakannya"
          title={
            <>
              Pilih cara
              <br />
              {" "}
              <em>yang paling cocok</em>
            </>
          }
          copy="RandFolio bisa hadir sebagai guided setup, customization yang lebih dalam, atau source handover. Batasnya tetap dijelaskan sejak awal."
        />
        <div className="license-grid mt-20 grid grid-cols-3 border-t border-l border-[var(--paper-line)] max-[760px]:grid-cols-1 max-[760px]:border-l-0">
          {licenseOptions.map(({ title, copy }) => (
            <article className="min-h-60 border-r border-b border-[var(--paper-line)] p-8 max-[760px]:border-l" key={title} data-reveal>
              <h3 className="mt-0 mb-16 text-[1.7rem] tracking-[-.04em]">{title}</h3>
              <p className="text-paper-muted">{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

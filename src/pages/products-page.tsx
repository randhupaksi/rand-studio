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
            Fondasi portfolio
            <br />
            {" "}
            <em>siap kamu jadikan milikmu</em>
          </>
        }
        intro="RandFolio adalah produk utama RandStudio: sistem website personal lengkap untuk menampilkan karya, konteks, dan langkah berikutnya yang jelas."
        aside="Ini adalah contoh product yang nyata, bukan case study client yang dibuat-buat."
      />
      <section
        className="product-page-feature section-pad paper-section"
        id="randfolio"
      >
        <div data-reveal>
          <ProductPreview />
        </div>
        <div className="product-page-copy">
          <p className="eyebrow">Satu sistem, banyak cerita</p>
          <h2>Dibuat untuk jadi milikmu</h2>
          <p>
            Strukturnya mendukung freelancer, fresh graduate, dan creative
            professional, sambil menjaga cerita, karya pilihan, dan arah contact
            tetap spesifik untuk setiap orang.
          </p>
          <ul>
            <li>
              <Check size={18} />
              Homepage personal bergaya editorial
            </li>
            <li>
              <Check size={18} />
              Route work dan case study
            </li>
            <li>
              <Check size={18} />
              Navigation dan motion yang responsive
            </li>
            <li>
              <Check size={18} />
              Alur project brief yang terarah
            </li>
          </ul>
          {external ? (
            <a
              className="button button-outline"
              data-cta-reveal
              href={randFolioUrl}
              target="_blank"
              rel="noreferrer"
            >
              Lihat product live <ExternalLink size={17} />
            </a>
          ) : (
            <ButtonLink to="/brief" tone="outline" reveal>
              Tanya tentang RandFolio
            </ButtonLink>
          )}
        </div>
      </section>
      <section className="persona-strip section-pad">
        <SectionIntro
          index="01"
          eyebrow="Fleksibel sejak awal"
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
        <div className="persona-grid">
          {personaDirections.map(({ initials, title, copy }, index) => (
            <article key={initials} data-reveal>
              <span>0{index + 1}</span>
              <div>{initials}</div>
              <h3>{title}</h3>
              <p>{copy}</p>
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
        <div className="license-grid">
          {licenseOptions.map(({ title, copy }) => (
            <article key={title} data-reveal>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

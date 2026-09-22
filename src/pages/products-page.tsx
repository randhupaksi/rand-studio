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
        eyebrow="Products / RandFolio"
        title={
          <>
            A portfolio foundation
            <br />
            <em>with room to become yours</em>
          </>
        }
        intro="RandFolio is RandStudio's flagship product: a complete personal website system for presenting work, context, and a clear next step."
        aside="It is a real product example - not an invented client case study."
      />
      <section
        className="product-page-feature section-pad paper-section"
        id="randfolio"
      >
        <div data-reveal>
          <ProductPreview />
        </div>
        <div className="product-page-copy">
          <p className="eyebrow">One system, many stories</p>
          <h2>Designed to be personalized not simply recolored</h2>
          <p>
            The structure supports freelancers, fresh graduates, and creative
            professionals while keeping the story, selected work, and contact
            direction specific to each person.
          </p>
          <ul>
            <li>
              <Check size={18} />
              Editorial personal homepage
            </li>
            <li>
              <Check size={18} />
              Work and case-study routes
            </li>
            <li>
              <Check size={18} />
              Responsive navigation and motion
            </li>
            <li>
              <Check size={18} />
              Guided project brief flow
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
              View live product <ExternalLink size={17} />
            </a>
          ) : (
            <ButtonLink to="/brief" tone="outline" reveal>
              Ask about RandFolio
            </ButtonLink>
          )}
        </div>
      </section>
      <section className="persona-strip section-pad">
        <SectionIntro
          index="01"
          eyebrow="Flexible by design"
          invert
          title={
            <>
              Same foundation
              <br />
              <em>Different emphasis</em>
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
          eyebrow="Ways to use it"
          title={
            <>
              Choose the ownership
              <br />
              <em>that matches the need</em>
            </>
          }
          copy="RandFolio can be delivered as a guided setup, deeper customization, or a source handover. The boundaries stay explicit."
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

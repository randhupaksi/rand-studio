import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionIntro } from "@/components/ui/section-intro";
import { services } from "@/data/services";

export function ServicesSection() {
  return (
    <section className="services-home section-pad">
      <SectionIntro
        index="02"
        eyebrow="Cara kita bisa bekerja sama"
        invert
        title={
          <>
            Mulai dari sini
            <br />
            {" "}
            <em>Bangun yang dibutuhkan</em>
          </>
        }
        copy="Layanan yang fokus untuk mengubah bahan mentah menjadi online presence yang berguna dan mudah diingat."
      />
      <div className="service-rows">
        {services.slice(0, 3).map((service) => (
          <Link
            to="/services"
            className={`service-row accent-${service.accent}`}
            key={service.title}
            data-reveal
          >
            <span>{service.number}</span>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <ArrowRight size={22} />
          </Link>
        ))}
      </div>
      <ButtonLink to="/services" tone="paper" reveal>
        Lihat semua layanan
      </ButtonLink>
    </section>
  );
}

import { BriefExperience } from "@/components/sections/brief/brief-experience";
import { PageHero } from "@/components/ui/page-hero";

export function BriefPage() {
  return (
    <>
      <PageHero
        eyebrow="Project brief"
        title={
          <>
            Mulai dari pertanyaan
            <br />
            {" "}
            <em>bangun website yang tepat</em>
          </>
        }
        intro="Ini adalah fit check, bukan komitmen. Ceritakan yang sudah kamu tahu sekarang; bagian yang belum jelas bisa kita bahas bersama."
        aside="Tidak perlu presentasi yang rapi atau bahasa teknis."
      />
      <BriefExperience />
    </>
  );
}

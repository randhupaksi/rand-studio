import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button-link";

export function WorkPage() {
  return (
    <>
      <PageHero
        className="work-page-hero"
        eyebrow="Work dan bukti"
        title={
          <>
            Work yang jujur
            <br />
            {" "}
            <em>Saat siap dibagikan</em>
          </>
        }
        intro="Halaman ini akan menampilkan project yang memang boleh dibagikan. Saat ini belum ada karya client yang dipublikasikan; kamu tetap bisa mengenal layanan dan pendekatan kerja RandStudio."
      />
      <section className="honest-empty section-pad coral-section grid grid-cols-[.3fr_1fr_.7fr_auto] items-center gap-12 max-[1080px]:grid-cols-[.3fr_1fr] max-[1080px]:[&>p]:col-start-2 max-[1080px]:[&>.button]:col-start-2 max-[760px]:grid-cols-1 max-[760px]:[&>p]:col-auto max-[760px]:[&>.button]:col-auto">
        <span className="eyebrow">Tetap transparan</span>
        <h2 className="m-0 text-[clamp(2.6rem,4.8vw,5.3rem)] leading-[.93] tracking-[-.06em]">Karya nyata, bukan klaim</h2>
        <p className="m-0">
          Project client baru akan ditampilkan setelah konteks dan izinnya jelas. Untuk sekarang, kenali dulu layanan dan proses yang tersedia.
        </p>
        <ButtonLink to="/services" tone="paper" reveal>
          Lihat layanan
        </ButtonLink>
      </section>
    </>
  );
}

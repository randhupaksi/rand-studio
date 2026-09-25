import { Check, Clipboard, Send } from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { studioEmail } from "@/data/site";
import type { BriefData } from "@/types/content";

const initialBrief: BriefData = {
  name: "",
  email: "",
  projectType: "",
  goal: "",
  audience: "",
  material: "",
  timeline: "",
  budget: "",
};

const processSteps = [
  ["01", "Konteksmu akan ditinjau berdasarkan kecocokan dan scope."],
  ["02", "Kamu akan menerima rekomendasi arah atau pertanyaan klarifikasi."],
  [
    "03",
    "Scope, fee, revisi, ownership, dan timing disepakati sebelum pekerjaan dimulai.",
  ],
];

function copyWithFallback(value: string) {
  const copyTarget = document.createElement("textarea");
  copyTarget.value = value;
  copyTarget.setAttribute("readonly", "");
  copyTarget.style.position = "fixed";
  copyTarget.style.opacity = "0";
  document.body.append(copyTarget);
  copyTarget.select();
  const copied = document.execCommand("copy");
  copyTarget.remove();
  return copied;
}

async function copyBrief(value: string) {
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Continue with the browser fallback below.
  }

  try {
    return copyWithFallback(value);
  } catch {
    return false;
  }
}

export function BriefExperience() {
  const [data, setData] = useState(initialBrief);
  const [submitted, setSubmitted] = useState(false);
  const [copyState, setCopyState] = useState<"idle" | "success" | "error">(
    "idle",
  );
  const summary = useMemo(
    () =>
      `BRIEF PROJECT RANDSTUDIO\n\nNama: ${data.name}\nEmail: ${data.email}\nProject: ${data.projectType}\nTimeline pilihan: ${data.timeline || "Fleksibel / belum yakin"}\nKonteks budget: ${data.budget || "Belum diisi"}\n\nWebsite ini perlu membantu:\n${data.goal}\n\nWebsite ini berbicara kepada:\n${data.audience}\n\nMaterial yang tersedia:\n${data.material || "Belum tersedia"}`,
    [data],
  );
  const mailto = studioEmail
    ? `mailto:${studioEmail}?subject=${encodeURIComponent(`Project brief dari ${data.name}`)}&body=${encodeURIComponent(summary)}`
    : undefined;

  const update = (key: keyof BriefData, value: string) =>
    setData((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    window.setTimeout(
      () => document.getElementById("brief-result")?.focus(),
      0,
    );
  };
  const copy = async () => {
    const copied = await copyBrief(summary);
    setCopyState(copied ? "success" : "error");
    window.setTimeout(() => setCopyState("idle"), 2400);
  };

  return (
    <section className="brief-layout section-pad paper-section">
      <aside className="brief-rail">
        <p className="eyebrow">Apa yang terjadi berikutnya</p>
        {processSteps.map(([number, text]) => (
          <div key={number}>
            <span>{number}</span>
            <p>{text}</p>
          </div>
        ))}
        <small>
          Tidak perlu password, credential pribadi, atau data client yang rahasia.
        </small>
      </aside>
      {!submitted ? (
        <form
          className="brief-form"
          onSubmit={submit}
          aria-describedby="brief-privacy-note"
        >
          <div className="form-heading">
            <span>01 / 03</span>
            <div>
              <h2>Tentang kamu</h2>
              <p>Semakin jelas konteksnya, semakin berguna rekomendasinya.</p>
            </div>
          </div>
          <div className="field-row">
            <label>
              Namamu
              <input
                required
                value={data.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="Kamu ingin dipanggil apa?"
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                value={data.email}
                onChange={(event) => update("email", event.target.value)}
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label>
            Dukungan seperti apa yang sedang kamu pertimbangkan?
            <select
              required
              value={data.projectType}
              onChange={(event) => update("projectType", event.target.value)}
            >
              <option value="" disabled>
                Pilih arah yang paling mendekati
              </option>
              <option>Setup template</option>
              <option>Custom website</option>
              <option>Strategi website</option>
              <option>Handover source code</option>
              <option>Maintenance</option>
              <option>Belum yakin</option>
            </select>
          </label>
          <div className="form-heading">
            <span>02 / 03</span>
            <div>
              <h2>Arah website-mu</h2>
              <p>Fokus pada hasil yang kamu inginkan, bukan solusi teknisnya.</p>
            </div>
          </div>
          <label className="field-primary">
            Website ini paling ingin kamu gunakan untuk apa?
            <textarea
              required
              value={data.goal}
              onChange={(event) => update("goal", event.target.value)}
              placeholder="Contoh: mendapat inquiry freelance, mendukung lamaran kerja, atau menampilkan karyamu dengan jelas."
            />
          </label>
          <label>
            Siapa yang ingin kamu ajak bicara?
            <textarea
              required
              value={data.audience}
              onChange={(event) => update("audience", event.target.value)}
              placeholder="Calon client, recruiter, collaborator, atau audiens spesifik lainnya."
            />
          </label>
          <label>
            Material apa yang sudah kamu punya?
            <textarea
              value={data.material}
              onChange={(event) => update("material", event.target.value)}
              placeholder="Project, foto, tulisan, profile yang sudah ada, atau belum punya apa-apa."
            />
          </label>
          <div className="form-heading">
            <span>03 / 03</span>
            <div>
              <h2>Timing dan kesiapan</h2>
              <p>Perkiraan akan membantu, tetapi tidak mengikatmu.</p>
            </div>
          </div>
          <div className="field-row">
            <label>
              Timeline yang kamu inginkan
              <input
                value={data.timeline}
                onChange={(event) => update("timeline", event.target.value)}
                placeholder="Tanggal tertentu atau fleksibel"
              />
            </label>
            <label>
              Konteks budget
              <input
                value={data.budget}
                onChange={(event) => update("budget", event.target.value)}
                placeholder="Opsional, tetapi akan membantu"
              />
            </label>
          </div>
          <button className="button button-lime form-submit" data-cta-reveal type="submit">
            Siapkan brief-ku <Send size={17} />
          </button>
          <p className="form-note" id="brief-privacy-note">
            Jawabanmu tetap tersimpan di browser ini sampai kamu memilih cara mengirimkannya.
          </p>
        </form>
      ) : (
        <div className="brief-result" id="brief-result" tabIndex={-1}>
          <div className="result-icon">
            <Check />
          </div>
          <span className="eyebrow">Brief sudah siap</span>
          <h2>Project-mu kini punya titik mulai yang lebih jelas</h2>
          <p>
            Review rangkumannya, copy, atau buka aplikasi email-mu. Belum ada
            apa pun yang terkirim secara otomatis.
          </p>
          <pre>{summary}</pre>
          <div className="result-actions">
            <button className="button button-lime" type="button" onClick={copy}>
              <Clipboard size={17} />
              {copyState === "success" ? "Sudah disalin" : "Salin brief"}
            </button>
            {mailto && (
              <a className="button button-outline" href={mailto}>
                Buka email <Send size={17} />
              </a>
            )}
            <button
              className="text-button"
              type="button"
              onClick={() => setSubmitted(false)}
            >
              Edit jawaban
            </button>
          </div>
          <p className="copy-status" aria-live="polite">
            {copyState === "success"
              ? "Brief sudah disalin. Kamu bisa paste ke channel contact pilihanmu."
              : copyState === "error"
                ? "Brief tidak bisa disalin otomatis. Pilih teks di atas lalu salin secara manual."
                : ""}
          </p>
          {!studioEmail && (
            <small>
              Email contact belum dikonfigurasi. Copy brief ini lalu kirim melalui
              channel contact pilihanmu.
            </small>
          )}
        </div>
      )}
    </section>
  );
}

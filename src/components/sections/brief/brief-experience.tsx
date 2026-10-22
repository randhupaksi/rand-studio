import { Check, Clipboard, Send } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { studioEmail } from '@/data/site'
import type { BriefData } from '@/types/content'

const initialBrief: BriefData = {
  name: '',
  email: '',
  projectType: '',
  goal: '',
  audience: '',
  material: '',
  timeline: '',
  budget: '',
}

const processSteps = [
  ['01', 'Konteksmu akan ditinjau berdasarkan kecocokan dan scope.'],
  ['02', 'Kamu akan menerima rekomendasi arah atau pertanyaan klarifikasi.'],
  ['03', 'Scope, fee, revisi, ownership, dan timing disepakati sebelum pekerjaan dimulai.'],
]

function copyWithFallback(value: string) {
  const copyTarget = document.createElement('textarea')
  copyTarget.value = value
  copyTarget.setAttribute('readonly', '')
  copyTarget.style.position = 'fixed'
  copyTarget.style.opacity = '0'
  document.body.append(copyTarget)
  copyTarget.select()
  const copied = document.execCommand('copy')
  copyTarget.remove()
  return copied
}

async function copyBrief(value: string) {
  try {
    if (navigator.clipboard?.writeText && window.isSecureContext) {
      await navigator.clipboard.writeText(value)
      return true
    }
  } catch {
    // Continue with the browser fallback below.
  }

  try {
    return copyWithFallback(value)
  } catch {
    return false
  }
}

export function BriefExperience() {
  const [data, setData] = useState(initialBrief)
  const [submitted, setSubmitted] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'success' | 'error'>('idle')
  const summary = useMemo(
    () =>
      `BRIEF PROJECT RANDSTUDIO\n\nNama: ${data.name}\nEmail: ${data.email}\nProject: ${data.projectType}\nTimeline pilihan: ${data.timeline || 'Fleksibel / belum yakin'}\nKonteks budget: ${data.budget || 'Belum diisi'}\n\nProject ini perlu membantu:\n${data.goal}\n\nPengguna atau penerima hasil:\n${data.audience}\n\nMaterial yang tersedia:\n${data.material || 'Belum tersedia'}`,
    [data],
  )
  const mailto = studioEmail
    ? `mailto:${studioEmail}?subject=${encodeURIComponent(`Project brief dari ${data.name}`)}&body=${encodeURIComponent(summary)}`
    : undefined

  const update = (key: keyof BriefData, value: string) =>
    setData(current => ({ ...current, [key]: value }))
  const submit = (event: FormEvent) => {
    event.preventDefault()
    setSubmitted(true)
    window.setTimeout(() => {
      const result = document.getElementById('brief-result')
      result?.focus({ preventScroll: true })
      result?.scrollIntoView({ block: 'start', behavior: 'instant' })
    }, 0)
  }
  const edit = () => {
    setSubmitted(false)
    window.setTimeout(() => {
      const form = document.getElementById('brief-form')
      form?.scrollIntoView({ block: 'start', behavior: 'instant' })
      form?.querySelector<HTMLInputElement>('input')?.focus({ preventScroll: true })
    }, 0)
  }
  const copy = async () => {
    const copied = await copyBrief(summary)
    setCopyState(copied ? 'success' : 'error')
    window.setTimeout(() => setCopyState('idle'), 2400)
  }

  return (
    <section className="brief-layout section-pad paper-section grid grid-cols-[.48fr_1fr] items-start gap-[8vw] max-[760px]:grid-cols-1">
      <aside className="brief-rail sticky top-[120px] max-[760px]:static max-[760px]:order-1">
        <p className="eyebrow mb-8">Apa yang terjadi berikutnya</p>
        {processSteps.map(([number, text]) => (
          <div
            className="grid grid-cols-[45px_1fr] border-t border-[var(--paper-line)] py-[1.2rem]"
            key={number}
          >
            <span className="font-mono text-[.7rem] leading-[1.8]">{number}</span>
            <p className="m-0 text-paper-muted">{text}</p>
          </div>
        ))}
        <small className="mt-8 block border-t border-coral py-4 text-paper-muted">
          Tidak perlu password, credential pribadi, atau data client yang rahasia.
        </small>
      </aside>
      {!submitted ? (
        <form
          id="brief-form"
          className="brief-form rounded-[1.2rem] border border-[var(--paper-line)] bg-paper-bright p-[clamp(1.3rem,3vw,3rem)] shadow-[0_20px_50px_rgb(58_42_67_/_8%)] max-[760px]:p-[1.1rem] [&_label]:mt-4 [&_label]:grid [&_label]:gap-[.55rem] [&_label]:text-[.78rem] [&_label]:font-semibold [&_input]:w-full [&_textarea]:w-full [&_select]:w-full [&_input]:rounded-[.55rem] [&_textarea]:rounded-[.55rem] [&_select]:rounded-[.55rem] [&_input]:border [&_textarea]:border [&_select]:border [&_input]:border-[var(--paper-line)] [&_textarea]:border-[var(--paper-line)] [&_select]:border-[var(--paper-line)] [&_input]:bg-paper [&_textarea]:bg-paper [&_select]:bg-paper [&_input]:px-4 [&_textarea]:px-4 [&_select]:px-4 [&_input]:py-[.9rem] [&_textarea]:py-[.9rem] [&_select]:py-[.9rem] [&_input]:text-ink [&_textarea]:text-ink [&_select]:text-ink [&_input]:outline-none [&_textarea]:outline-none [&_select]:outline-none [&_input]:transition-[border-color,box-shadow,background] [&_textarea]:transition-[border-color,box-shadow,background] [&_select]:transition-[border-color,box-shadow,background] [&_input:hover]:border-[#96899c] [&_textarea:hover]:border-[#96899c] [&_select:hover]:border-[#96899c] [&_input:focus]:border-violet [&_textarea:focus]:border-violet [&_select:focus]:border-violet [&_input:focus]:bg-white [&_textarea:focus]:bg-white [&_select:focus]:bg-white [&_input:focus]:shadow-[0_0_0_3px_rgb(125_73_232_/_15%)] [&_textarea:focus]:shadow-[0_0_0_3px_rgb(125_73_232_/_15%)] [&_select:focus]:shadow-[0_0_0_3px_rgb(125_73_232_/_15%)] [&_textarea]:min-h-[95px] [&_textarea]:resize-none [&_textarea]:leading-[1.5] [&_.field-primary_textarea]:min-h-[140px]"
          onSubmit={submit}
          aria-describedby="brief-privacy-note"
        >
          <div className="form-heading grid grid-cols-[80px_1fr] border-0 pt-0 max-[760px]:grid-cols-1 max-[760px]:gap-[.6rem]">
            <span className="font-mono text-[.7rem] leading-[1.6]">01 / 03</span>
            <div>
              <h2 className="mt-0 mb-[.3rem] text-[1.8rem] tracking-[-.04em]">Tentang kamu</h2>
              <p className="m-0 text-[.88rem] text-paper-muted">
                Semakin jelas konteksnya, semakin berguna rekomendasinya.
              </p>
            </div>
          </div>
          <div className="field-row grid grid-cols-2 gap-4 max-[760px]:grid-cols-1 max-[760px]:gap-0">
            <label>
              Namamu (wajib)
              <input
                required
                autoComplete="name"
                value={data.name}
                onChange={event => update('name', event.target.value)}
                placeholder="Kamu ingin dipanggil apa?"
              />
            </label>
            <label>
              Email (wajib)
              <input
                required
                type="email"
                autoComplete="email"
                value={data.email}
                onChange={event => update('email', event.target.value)}
                placeholder="you@example.com"
              />
            </label>
          </div>
          <label>
            Bantuan yang kamu butuhkan (wajib)
            <select
              required
              value={data.projectType}
              onChange={event => update('projectType', event.target.value)}
            >
              <option value="" disabled>
                Pilih arah yang paling mendekati
              </option>
              <option>Pembuatan website (statis atau dinamis)</option>
              <option>UI/UX design di Figma</option>
              <option>Desain visual digital</option>
              <option>Bimbingan tugas atau project web</option>
              <option>Setup website berbasis template</option>
              <option>Strategi website</option>
              <option>Handover source code</option>
              <option>Maintenance website</option>
              <option>Belum yakin</option>
            </select>
          </label>
          <div className="form-heading mt-[3.2rem] mb-6 grid grid-cols-[80px_1fr] border-t border-[var(--paper-line)] pt-6 max-[760px]:grid-cols-1 max-[760px]:gap-[.6rem]">
            <span className="font-mono text-[.7rem] leading-[1.6]">02 / 03</span>
            <div>
              <h2 className="mt-0 mb-[.3rem] text-[1.8rem] tracking-[-.04em]">Arah project-mu</h2>
              <p className="m-0 text-[.88rem] text-paper-muted">
                Ceritakan hasil yang kamu butuhkan, bukan hanya solusi teknisnya.
              </p>
            </div>
          </div>
          <label className="field-primary">
            Kebutuhan atau tujuan project (wajib)
            <textarea
              required
              value={data.goal}
              onChange={event => update('goal', event.target.value)}
              placeholder="Contoh: membuat website usaha, merancang alur aplikasi, menyiapkan materi visual, atau memahami tugas web."
            />
          </label>
          <label>
            Siapa pengguna atau penerima hasilnya? (wajib)
            <textarea
              required
              value={data.audience}
              onChange={event => update('audience', event.target.value)}
              placeholder="Pengguna website, audiens desain, atau konteks tugas dan kriteria dari sekolah/kampus."
            />
          </label>
          <label>
            Material yang sudah kamu punya (opsional)
            <textarea
              value={data.material}
              onChange={event => update('material', event.target.value)}
              placeholder="Project, foto, tulisan, profile yang sudah ada, atau belum punya apa-apa."
            />
          </label>
          <div className="form-heading mt-[3.2rem] mb-6 grid grid-cols-[80px_1fr] border-t border-[var(--paper-line)] pt-6 max-[760px]:grid-cols-1 max-[760px]:gap-[.6rem]">
            <span className="font-mono text-[.7rem] leading-[1.6]">03 / 03</span>
            <div>
              <h2 className="mt-0 mb-[.3rem] text-[1.8rem] tracking-[-.04em]">
                Timing dan kesiapan
              </h2>
              <p className="m-0 text-[.88rem] text-paper-muted">
                Perkiraan akan membantu, tetapi tidak mengikatmu.
              </p>
            </div>
          </div>
          <div className="field-row grid grid-cols-2 gap-4 max-[760px]:grid-cols-1 max-[760px]:gap-0">
            <label>
              Timeline (opsional)
              <input
                value={data.timeline}
                onChange={event => update('timeline', event.target.value)}
                placeholder="Tanggal tertentu atau fleksibel"
              />
            </label>
            <label>
              Budget (opsional)
              <input
                value={data.budget}
                onChange={event => update('budget', event.target.value)}
                placeholder="Opsional, tetapi akan membantu"
              />
            </label>
          </div>
          <button
            className="button button-lime form-submit mt-8 border-0"
            data-cta-reveal
            type="submit"
          >
            Siapkan brief-ku <Send size={17} />
          </button>
          <p
            className="form-note mt-[.8rem] mb-0 text-[.72rem] text-paper-muted"
            id="brief-privacy-note"
          >
            Belum ada jawaban yang terkirim. Data hanya ada selama halaman ini terbuka dan akan
            hilang saat reload. Siapkan dan salin brief sebelum meninggalkan halaman.
          </p>
        </form>
      ) : (
        <div
          className="brief-result rounded-[1.2rem] border border-[var(--paper-line)] bg-paper-bright p-[clamp(1.3rem,3vw,3rem)] shadow-[0_20px_50px_rgb(58_42_67_/_8%)] focus:outline-none max-[760px]:p-[1.1rem]"
          id="brief-result"
          tabIndex={-1}
        >
          <div className="result-icon mb-8 grid h-[3.2rem] w-[3.2rem] place-items-center rounded-full bg-lime text-ink">
            <Check />
          </div>
          <span className="eyebrow">Brief sudah siap</span>
          <h2 className="mt-6 mb-4 text-[clamp(2.5rem,4vw,4.5rem)] leading-[.94] tracking-[-.06em]">
            Arah project-mu mulai jelas
          </h2>
          <p className="text-paper-muted">
            Review rangkumannya, copy, atau buka aplikasi email-mu. Belum ada apa pun yang terkirim
            secara otomatis.
          </p>
          <pre className="my-8 max-h-[440px] overflow-auto border border-[var(--paper-line)] bg-paper p-6 font-mono text-[.8rem] leading-[1.6] whitespace-pre-wrap text-ink max-[760px]:p-4">
            {summary}
          </pre>
          <div className="result-actions flex flex-wrap gap-3">
            <button className="button button-lime" type="button" onClick={copy}>
              <Clipboard size={17} />
              {copyState === 'success' ? 'Sudah disalin' : 'Salin brief'}
            </button>
            {mailto && (
              <a className="button button-outline" href={mailto}>
                Buka email <Send size={17} />
              </a>
            )}
            <button
              className="text-button cursor-pointer border-0 bg-transparent p-[.7rem] font-semibold text-ink"
              type="button"
              onClick={edit}
            >
              Edit jawaban
            </button>
          </div>
          <p
            className="copy-status mt-4 mb-0 min-h-[1.5em] text-[.78rem] text-paper-muted"
            aria-live="polite"
          >
            {copyState === 'success'
              ? 'Brief sudah disalin. Kamu bisa paste ke channel contact pilihanmu.'
              : copyState === 'error'
                ? 'Brief tidak bisa disalin otomatis. Pilih teks di atas lalu salin secara manual.'
                : ''}
          </p>
          {!studioEmail && (
            <small className="text-paper-muted">
              Email contact belum dikonfigurasi. Copy brief ini lalu kirim melalui channel contact
              pilihanmu.
            </small>
          )}
        </div>
      )}
    </section>
  )
}

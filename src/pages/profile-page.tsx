import { ButtonLink } from '@/components/ui/button-link'
import randhuPortrait from '@/assets/profile/randhu-paksi-membumi.png'

const directWork = [
  {
    label: '01 / Direction',
    title: 'Menyusun yang penting',
    copy: 'Tujuan, audiens, dan cerita utama dirapikan sebelum visual atau kode mengambil perhatian.',
  },
  {
    label: '02 / Interface',
    title: 'Membuatnya mudah dipahami',
    copy: 'Hierarki konten, detail interaksi, dan responsivitas dibentuk agar website terasa jelas saat digunakan.',
  },
  {
    label: '03 / Frontend',
    title: 'Mewujudkan sampai siap pakai',
    copy: 'Desain diterjemahkan menjadi website yang rapi, responsif, dan siap ditinjau atau dikembangkan lebih lanjut.',
  },
]

const capabilities = [
  {
    number: '01',
    title: 'Membentuk arah',
    copy: 'UI/UX planning, content hierarchy, dan visual references dipakai untuk menemukan apa yang perlu disampaikan sebelum mulai mendesain.',
  },
  {
    number: '02',
    title: 'Merancang interface',
    copy: 'Visual hierarchy, responsive behaviour, dan detail interaksi disusun agar website terasa khas sekaligus tetap mudah dipakai.',
  },
  {
    number: '03',
    title: 'Mewujudkan di frontend',
    copy: 'Desain diterjemahkan menjadi interface yang rapi dan siap diteruskan dengan fondasi frontend yang familiar untuk dikelola.',
  },
  {
    number: '04',
    title: 'Menghubungkan product logic',
    copy: 'Untuk kebutuhan product yang lebih dalam, aku juga terbiasa menangani alur aplikasi, validasi form, serta koneksi interface ke data dan API.',
  },
]

const stackGroups = [
  {
    number: '01',
    title: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'GSAP'],
  },
  {
    number: '02',
    title: 'Interface & design',
    items: ['Figma', 'UI/UX planning', 'Visual hierarchy', 'Responsive design', 'Design systems'],
  },
  {
    number: '03',
    title: 'Product logic',
    items: ['Go', 'REST APIs', 'MySQL', 'Forms & validation', 'Role-aware flows'],
  },
  {
    number: '04',
    title: 'Collaboration',
    items: ['Git workflow', 'Figma handoff', 'Project communication', 'Frontend mentoring'],
  },
]

export function ProfilePage() {
  return (
    <>
      <section className="profile-hero section-pad">
        <div className="profile-hero__lead">
          <p className="eyebrow text-lime" data-hero-reveal>
            01 / Orang di balik RandStudio
          </p>
          <h1 data-hero-reveal>
            Randhu
            <br />
            <em>Paksi Membumi</em>
          </h1>
          <p className="profile-hero__role" data-hero-reveal>
            Founder, designer, dan frontend developer
          </p>
        </div>

        <div className="profile-portrait" data-hero-reveal>
          <span className="profile-portrait__label">Independent studio</span>
          <div className="profile-portrait__surface">
            <img src={randhuPortrait} alt="Randhu Paksi Membumi, pemilik RandStudio" />
          </div>
          <span className="profile-portrait__note">Dari ide ke website siap pakai</span>
        </div>

        <div className="profile-hero__note" data-hero-reveal>
          <p>
            RandStudio dijalankan langsung oleh Randhu. Dari brief awal sampai handoff, arah, desain
            interface, dan implementasi frontend tetap dikerjakan dalam satu alur yang nyambung.
          </p>
          <ButtonLink to="/brief" reveal>
            Mulai percakapan
          </ButtonLink>
        </div>
      </section>

      <section className="profile-practice section-pad paper-section">
        <div className="profile-practice__intro" data-reveal>
          <p className="eyebrow">02 / Cara kerja langsung</p>
          <h2>
            Satu partner,
            <br />
            <em>satu arah kerja</em>
          </h2>
        </div>
        <div className="profile-practice__copy" data-reveal>
          <p>
            Aku menggabungkan cara berpikir visual dan implementasi frontend agar keputusan tidak
            terputus antara konsep, desain, dan hasil akhirnya.
          </p>
          <p>
            Pendekatan ini cocok untuk personal website, portfolio, dan project web yang perlu
            terasa khas tetapi tetap mudah dipakai.
          </p>
        </div>
        <div className="profile-practice__steps">
          {directWork.map(step => (
            <article key={step.label} data-reveal>
              <span>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-capabilities section-pad">
        <div className="profile-capabilities__heading" data-reveal>
          <p className="eyebrow text-lime">03 / Profil kerja</p>
          <h2>
            Keahlian yang
            <br />
            <em>mewujudkan ide</em>
          </h2>
        </div>

        <dl className="profile-facts" data-reveal>
          <div>
            <dt>Saat ini</dt>
            <dd>Founder RandStudio</dd>
            <span>Freelance full-stack developer</span>
          </div>
          <div>
            <dt>Pengalaman</dt>
            <dd>Frontend developer</dd>
            <span>Matik Creative Technology</span>
          </div>
          <div>
            <dt>Fokus</dt>
            <dd>Interface yang jelas</dd>
            <span>Strategi, visual, dan frontend</span>
          </div>
        </dl>

        <div className="profile-capabilities__list">
          {capabilities.map(capability => (
            <article key={capability.number} data-reveal>
              <span className="profile-capabilities__number">{capability.number}</span>
              <div>
                <h3>{capability.title}</h3>
                <p>{capability.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-stack section-pad paper-section">
        <div className="profile-stack__intro" data-reveal>
          <p className="eyebrow">04 / Stack & skills</p>
          <h2>
            Dari desain
            <br />
            <em>ke website</em>
          </h2>
          <p>
            Pilihan tools selalu mengikuti kebutuhan project. Yang penting bukan teknologinya saja,
            tetapi bagaimana semuanya dipakai untuk membuat pengalaman yang jelas dan siap
            digunakan.
          </p>
        </div>

        <div className="profile-stack__groups">
          {stackGroups.map(group => (
            <article key={group.number} data-reveal>
              <span>{group.number}</span>
              <h3>{group.title}</h3>
              <ul aria-label={`Stack ${group.title}`}>
                {group.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-closing section-pad coral-section">
        <p className="eyebrow" data-reveal>
          05 / Langsung ke orangnya
        </p>
        <div className="profile-closing__content">
          <h2 data-reveal>
            Punya ide yang ingin
            <br />
            <em>dibuat lebih jelas?</em>
          </h2>
          <div data-reveal>
            <p>
              Kirim konteks singkat tentang project-mu. Kita mulai dari hal yang perlu dipahami,
              lalu tentukan langkah yang paling masuk akal.
            </p>
            <ButtonLink to="/brief" tone="paper" reveal>
              Ceritakan project-mu
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}

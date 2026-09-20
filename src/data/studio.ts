export const navigation = [
  { label: 'Services', to: '/services' },
  { label: 'RandFolio', to: '/products' },
  { label: 'Work', to: '/work' },
  { label: 'About', to: '/about' },
  { label: 'FAQ', to: '/faq' },
]

export const services = [
  {
    number: '01', title: 'Template setup',
    summary: 'A focused personal website built from a proven foundation, then shaped around your own story and work.',
    bestFor: 'People who want to launch clearly without starting from a blank page.',
    includes: ['Content direction', 'Template personalization', 'Responsive quality check', 'Launch handoff'], accent: 'lime',
  },
  {
    number: '02', title: 'Custom website',
    summary: 'A distinct website direction for work that needs its own structure, visual language, and interaction.',
    bestFor: 'Independent professionals with a specific offer, audience, or body of work.',
    includes: ['Discovery and direction', 'Custom interface design', 'Frontend development', 'Launch support'], accent: 'violet',
  },
  {
    number: '03', title: 'Website strategy',
    summary: 'A clarity session that turns scattered ideas into a useful website narrative and practical page plan.',
    bestFor: 'People who know they need a site but are not ready to design or build yet.',
    includes: ['Positioning review', 'Audience and goal mapping', 'Content hierarchy', 'Recommended next step'], accent: 'blue',
  },
  {
    number: '04', title: 'Source handover',
    summary: 'A documented source-code package for clients who need long-term ownership and technical flexibility.',
    bestFor: 'Teams or individuals with their own developer or future product roadmap.',
    includes: ['Clean project source', 'Setup notes', 'Deployment guidance', 'Ownership terms'], accent: 'coral',
  },
  {
    number: '05', title: 'Maintenance',
    summary: 'Ongoing care for updates, small improvements, and the details that keep a website useful after launch.',
    bestFor: 'Clients who prefer a reliable partner instead of managing every change alone.',
    includes: ['Content updates', 'Interface refinements', 'Technical checks', 'Agreed support window'], accent: 'pink',
  },
]

export const process = [
  { number: '01', title: 'Find the signal', copy: 'We clarify the audience, outcome, and material already worth keeping.' },
  { number: '02', title: 'Shape the story', copy: 'The content becomes a deliberate page structure instead of a list of everything.' },
  { number: '03', title: 'Build with character', copy: 'Design, responsive behavior, and motion are developed as one coherent system.' },
  { number: '04', title: 'Refine and release', copy: 'We review the real experience, resolve the edges, and prepare a clear handoff.' },
]

export const faqs = [
  { question: 'Do I need finished website copy before we start?', answer: 'No. Rough notes, existing profiles, project links, and a clear conversation are enough to begin. Content direction is part of the process, while final writing depth depends on the agreed scope.' },
  { question: 'Is RandFolio just a downloadable template?', answer: 'RandFolio is a proven product foundation. It can support a guided setup, customization, or a more complete handover. The offer is the finished result and the thinking around it, not only a folder of source files.' },
  { question: 'How is a custom website different from template setup?', answer: 'Template setup starts from an established content and interface system. Custom work begins with your specific goals and can change the information architecture, visual direction, and interaction model more substantially.' },
  { question: 'How much does a project cost?', answer: 'Pricing follows scope: the number of pages, content readiness, customization depth, timeline, and handover needs. Share a brief first and you will receive a clear recommendation before committing.' },
  { question: 'Are domain and hosting included?', answer: 'They are discussed explicitly in the proposal. RandStudio can guide setup and deployment, but recurring third-party fees remain transparent and separate unless the scope says otherwise.' },
  { question: 'Will I own the website?', answer: 'Usage, source access, and ownership are written into each package. A source-code handover is available when full technical ownership is important to your workflow.' },
  { question: 'Can you guarantee clients, hiring, or business growth?', answer: 'No. A thoughtful website can improve clarity, credibility, and how easily people understand your work, but it cannot honestly guarantee a commercial outcome.' },
]

export const proofPoints = [
  { label: 'Live product system', value: 'RandFolio', copy: 'A complete portfolio foundation with multiple personas, responsive behavior, and a guided brief flow.' },
  { label: 'Visible process', value: 'From brief to release', copy: 'Every engagement has an explicit scope, decision trail, review point, and delivery path.' },
  { label: 'Independent ownership', value: 'Built by Randhu', copy: 'Strategy, interface craft, and frontend implementation stay connected instead of being passed between layers.' },
]

export const studioEmail = import.meta.env.VITE_CONTACT_EMAIL as string | undefined
export const randFolioUrl = (import.meta.env.VITE_RANDFOLIO_URL as string | undefined) || '/products#randfolio'

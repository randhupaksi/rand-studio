import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ActionLink, ProductPreview, SectionIntro } from '../components/site'
import { process, proofPoints, services } from '../data/studio'

export function HomePage() {
  return <>
    <section className="home-hero section-pad">
      <div className="hero-copy">
        <p className="eyebrow" data-hero-reveal>Independent digital product studio</p>
        <h1 data-hero-reveal><span>A clearer home for</span> <em>work worth sharing.</em></h1>
        <p className="hero-intro" data-hero-reveal>RandStudio shapes your story, services, and selected work into a personal website that feels considered, communicates clearly, and is ready to use.</p>
        <div className="hero-actions" data-hero-reveal><ActionLink to="/brief">Start a project</ActionLink><ActionLink to="/products" tone="outline">Explore RandFolio</ActionLink></div>
      </div>
      <div className="hero-stage" data-hero-reveal>
        <div className="stage-label"><span>01</span><span>Flagship product</span></div><ProductPreview compact />
        <div className="hero-orbit orbit-a">Clear direction</div><div className="hero-orbit orbit-b">Built to adapt</div>
      </div>
      <a className="scroll-cue" href="#why"><span>Why it matters</span><ArrowDownRight size={18} /></a>
    </section>
    <section className="problem-section section-pad paper-section" id="why">
      <SectionIntro index="01" eyebrow="The actual problem" title={<>Your work is not unclear.<br /><em>Its presentation is.</em></>} copy="Scattered links, unfinished case studies, and generic profiles make good work harder to understand than it should be." />
      <div className="problem-list">{[
        ['A blank page', 'You know the work, but not how to turn it into a focused website story.'],
        ['Too much to explain', 'Everything feels important, so visitors are left to find the signal themselves.'],
        ['A site that never ships', 'Design, copy, technology, and launch become four separate problems.'],
      ].map(([title, copy], index) => <article key={title} data-reveal><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>
    <section className="services-home section-pad">
      <SectionIntro index="02" eyebrow="Ways to work together" invert title={<>Start where you are.<br /><em>Build what you need.</em></>} copy="A focused set of services for turning raw material into a useful, memorable online presence." />
      <div className="service-rows">{services.slice(0, 3).map((service) => <Link to="/services" className={`service-row accent-${service.accent}`} key={service.title} data-reveal><span>{service.number}</span><h3>{service.title}</h3><p>{service.summary}</p><ArrowRight size={22} /></Link>)}</div>
      <ActionLink to="/services" tone="paper">See every service</ActionLink>
    </section>
    <section className="product-feature section-pad paper-section">
      <div className="product-copy"><SectionIntro index="03" eyebrow="Flagship product" title={<>Meet RandFolio.<br /><em>A proven place to begin.</em></>} copy="One flexible portfolio system, shaped around real people instead of generic placeholder content." />
        <div className="feature-points" data-reveal><p><span>01</span> Guided content structure</p><p><span>02</span> Responsive editorial design</p><p><span>03</span> Personalization and launch path</p></div><ActionLink to="/products" tone="outline">Explore the product</ActionLink>
      </div><div data-reveal><ProductPreview /></div>
    </section>
    <section className="process-section section-pad violet-section"><SectionIntro index="04" eyebrow="A practical process" invert title={<>Less mystery.<br /><em>More momentum.</em></>} copy="The process keeps decisions visible and gives every stage a reason to exist." /><div className="process-grid">{process.map((step) => <article key={step.number} data-reveal><span>{step.number}</span><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></section>
    <section className="proof-section section-pad paper-section"><SectionIntro index="05" eyebrow="Proof without theatre" title={<>Inspect the work.<br /><em>Understand the thinking.</em></>} copy="No invented clients or inflated results. Start with what can actually be seen, explored, and discussed." /><div className="proof-grid">{proofPoints.map((point) => <article key={point.label} data-reveal><span>{point.label}</span><h3>{point.value}</h3><p>{point.copy}</p></article>)}</div><ActionLink to="/work" tone="outline">See the proof</ActionLink></section>
    <section className="founder-section section-pad"><p className="eyebrow" data-reveal>Founder-led by design</p><div className="founder-grid"><h2 data-reveal>One line of thinking from the first question to the final detail</h2><div data-reveal><p>RandStudio is built by Randhu as an independent, frontend-led studio. Strategy, interface decisions, and implementation stay close together - so the website does not lose its purpose between handoffs.</p><Link className="text-link on-dark" to="/about">About the studio <ArrowRight size={18} /></Link></div></div></section>
    <section className="closing-cta section-pad coral-section"><p className="eyebrow" data-reveal>Have work worth placing properly?</p><h2 data-reveal>Bring the raw material.<br /><em>We will find the shape.</em></h2><div data-reveal><ActionLink to="/brief" tone="paper">Start your brief</ActionLink><p>No polished brief required. Honest context is enough.</p></div></section>
  </>
}

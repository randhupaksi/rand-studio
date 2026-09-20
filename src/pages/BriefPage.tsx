import { Check, Clipboard, Send } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { PageHero } from '../components/site'
import { studioEmail } from '../data/studio'

type BriefData = { name: string; email: string; projectType: string; goal: string; audience: string; material: string; timeline: string; budget: string }
const initial: BriefData = { name: '', email: '', projectType: '', goal: '', audience: '', material: '', timeline: '', budget: '' }

export function BriefPage() {
  const [data, setData] = useState(initial); const [submitted, setSubmitted] = useState(false); const [copied, setCopied] = useState(false)
  const summary = useMemo(() => `RANDSTUDIO PROJECT BRIEF\n\nName: ${data.name}\nEmail: ${data.email}\nProject: ${data.projectType}\nPreferred timeline: ${data.timeline || 'Flexible / not sure yet'}\nBudget context: ${data.budget || 'Not provided'}\n\nWhat the website should help with:\n${data.goal}\n\nWho it should speak to:\n${data.audience}\n\nAvailable material:\n${data.material || 'Not provided yet'}`, [data])
  const update = (key: keyof BriefData, value: string) => setData((current) => ({ ...current, [key]: value }))
  const submit = (event: FormEvent) => { event.preventDefault(); setSubmitted(true); window.setTimeout(() => document.getElementById('brief-result')?.focus(), 0) }
  const copy = async () => { await navigator.clipboard.writeText(summary); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
  const mailto = studioEmail ? `mailto:${studioEmail}?subject=${encodeURIComponent(`Project brief from ${data.name}`)}&body=${encodeURIComponent(summary)}` : undefined
  return <><PageHero eyebrow="Project brief" title={<>Start with the questions<br /><em>that shape the right website</em></>} intro="This is a fit check, not a commitment. Share what you know now; unclear parts can be handled together." aside="No polished presentation or technical language required." />
    <section className="brief-layout section-pad paper-section"><aside className="brief-rail"><p className="eyebrow">What happens next</p>{[['01','Your context is reviewed for fit and scope.'],['02','You receive a recommended direction or a clarification request.'],['03','Scope, fee, revisions, ownership, and timing are agreed before work.']].map(([n,t]) => <div key={n}><span>{n}</span><p>{t}</p></div>)}<small>No passwords, private credentials, or confidential client data.</small></aside>
      {!submitted ? <form className="brief-form" onSubmit={submit}>
        <div className="form-heading"><span>01 / 03</span><div><h2>About you</h2><p>A little context makes the recommendation more useful.</p></div></div>
        <div className="field-row"><label>Your name<input required value={data.name} onChange={(e) => update('name', e.target.value)} placeholder="How should we address you?" /></label><label>Email<input required type="email" value={data.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" /></label></div>
        <label>What kind of support are you considering?<select required value={data.projectType} onChange={(e) => update('projectType', e.target.value)}><option value="" disabled>Choose the closest direction</option><option>Template setup</option><option>Custom website</option><option>Website strategy</option><option>Source code handover</option><option>Maintenance</option><option>Not sure yet</option></select></label>
        <div className="form-heading"><span>02 / 03</span><div><h2>Your website direction</h2><p>Focus on the outcome, not the technical solution.</p></div></div>
        <label className="field-primary">What should the website help you do?<textarea required value={data.goal} onChange={(e) => update('goal', e.target.value)} placeholder="For example: get freelance inquiries, support job applications, or present my work clearly." /></label>
        <label>Who should it speak to?<textarea required value={data.audience} onChange={(e) => update('audience', e.target.value)} placeholder="Potential clients, recruiters, collaborators, or another specific audience." /></label>
        <label>What material do you already have?<textarea value={data.material} onChange={(e) => update('material', e.target.value)} placeholder="Projects, photos, writing, an existing profile, or nothing yet." /></label>
        <div className="form-heading"><span>03 / 03</span><div><h2>Timing and readiness</h2><p>Estimates are useful. They do not lock you in.</p></div></div>
        <div className="field-row"><label>Preferred timeline<input value={data.timeline} onChange={(e) => update('timeline', e.target.value)} placeholder="A date or flexible" /></label><label>Budget context<input value={data.budget} onChange={(e) => update('budget', e.target.value)} placeholder="Optional, but useful" /></label></div>
        <button className="button button-lime form-submit" type="submit">Prepare my brief <Send size={17} /></button><p className="form-note">Your answers stay in this browser until you choose how to send them.</p>
      </form> : <div className="brief-result" id="brief-result" tabIndex={-1}><div className="result-icon"><Check /></div><span className="eyebrow">Brief prepared</span><h2>Your project has a clearer starting point</h2><p>Review the summary, copy it, or open your email app. Nothing has been sent automatically.</p><pre>{summary}</pre><div className="result-actions"><button className="button button-lime" type="button" onClick={copy}><Clipboard size={17} />{copied ? 'Copied' : 'Copy brief'}</button>{mailto && <a className="button button-outline" href={mailto}>Open email <Send size={17} /></a>}<button className="text-button" type="button" onClick={() => setSubmitted(false)}>Edit answers</button></div>{!studioEmail && <small>Contact email is not configured yet. Copy this brief and send it through your preferred contact channel.</small>}</div>}
    </section></>
}

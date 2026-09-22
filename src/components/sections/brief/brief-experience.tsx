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
  ["01", "Your context is reviewed for fit and scope."],
  ["02", "You receive a recommended direction or a clarification request."],
  [
    "03",
    "Scope, fee, revisions, ownership, and timing are agreed before work.",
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
      `RANDSTUDIO PROJECT BRIEF\n\nName: ${data.name}\nEmail: ${data.email}\nProject: ${data.projectType}\nPreferred timeline: ${data.timeline || "Flexible / not sure yet"}\nBudget context: ${data.budget || "Not provided"}\n\nWhat the website should help with:\n${data.goal}\n\nWho it should speak to:\n${data.audience}\n\nAvailable material:\n${data.material || "Not provided yet"}`,
    [data],
  );
  const mailto = studioEmail
    ? `mailto:${studioEmail}?subject=${encodeURIComponent(`Project brief from ${data.name}`)}&body=${encodeURIComponent(summary)}`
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
        <p className="eyebrow">What happens next</p>
        {processSteps.map(([number, text]) => (
          <div key={number}>
            <span>{number}</span>
            <p>{text}</p>
          </div>
        ))}
        <small>
          No passwords, private credentials, or confidential client data.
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
              <h2>About you</h2>
              <p>A little context makes the recommendation more useful.</p>
            </div>
          </div>
          <div className="field-row">
            <label>
              Your name
              <input
                required
                value={data.name}
                onChange={(event) => update("name", event.target.value)}
                placeholder="How should we address you?"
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
            What kind of support are you considering?
            <select
              required
              value={data.projectType}
              onChange={(event) => update("projectType", event.target.value)}
            >
              <option value="" disabled>
                Choose the closest direction
              </option>
              <option>Template setup</option>
              <option>Custom website</option>
              <option>Website strategy</option>
              <option>Source code handover</option>
              <option>Maintenance</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <div className="form-heading">
            <span>02 / 03</span>
            <div>
              <h2>Your website direction</h2>
              <p>Focus on the outcome, not the technical solution.</p>
            </div>
          </div>
          <label className="field-primary">
            What should the website help you do?
            <textarea
              required
              value={data.goal}
              onChange={(event) => update("goal", event.target.value)}
              placeholder="For example: get freelance inquiries, support job applications, or present my work clearly."
            />
          </label>
          <label>
            Who should it speak to?
            <textarea
              required
              value={data.audience}
              onChange={(event) => update("audience", event.target.value)}
              placeholder="Potential clients, recruiters, collaborators, or another specific audience."
            />
          </label>
          <label>
            What material do you already have?
            <textarea
              value={data.material}
              onChange={(event) => update("material", event.target.value)}
              placeholder="Projects, photos, writing, an existing profile, or nothing yet."
            />
          </label>
          <div className="form-heading">
            <span>03 / 03</span>
            <div>
              <h2>Timing and readiness</h2>
              <p>Estimates are useful. They do not lock you in.</p>
            </div>
          </div>
          <div className="field-row">
            <label>
              Preferred timeline
              <input
                value={data.timeline}
                onChange={(event) => update("timeline", event.target.value)}
                placeholder="A date or flexible"
              />
            </label>
            <label>
              Budget context
              <input
                value={data.budget}
                onChange={(event) => update("budget", event.target.value)}
                placeholder="Optional, but useful"
              />
            </label>
          </div>
          <button className="button button-lime form-submit" data-cta-reveal type="submit">
            Prepare my brief <Send size={17} />
          </button>
          <p className="form-note" id="brief-privacy-note">
            Your answers stay in this browser until you choose how to send them.
          </p>
        </form>
      ) : (
        <div className="brief-result" id="brief-result" tabIndex={-1}>
          <div className="result-icon">
            <Check />
          </div>
          <span className="eyebrow">Brief prepared</span>
          <h2>Your project has a clearer starting point</h2>
          <p>
            Review the summary, copy it, or open your email app. Nothing has
            been sent automatically.
          </p>
          <pre>{summary}</pre>
          <div className="result-actions">
            <button className="button button-lime" type="button" onClick={copy}>
              <Clipboard size={17} />
              {copyState === "success" ? "Copied" : "Copy brief"}
            </button>
            {mailto && (
              <a className="button button-outline" href={mailto}>
                Open email <Send size={17} />
              </a>
            )}
            <button
              className="text-button"
              type="button"
              onClick={() => setSubmitted(false)}
            >
              Edit answers
            </button>
          </div>
          <p className="copy-status" aria-live="polite">
            {copyState === "success"
              ? "Brief copied. You can paste it into your preferred contact channel."
              : copyState === "error"
                ? "Copy was unavailable. Select the brief above and copy it manually."
                : ""}
          </p>
          {!studioEmail && (
            <small>
              Contact email is not configured yet. Copy this brief and send it
              through your preferred contact channel.
            </small>
          )}
        </div>
      )}
    </section>
  );
}

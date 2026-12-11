"use client";
import { useRef, useState } from "react";
import Link from "next/link";

/** A short, unsaved starter check at the bottom of the landing page. It only routes people to real pages:
 *  sign-up (the full questionnaire runs after that) or the sponsor comparison with matching filters. */
type Host = "looking" | "talking" | "offer" | "unsure";
type Category = "intern" | "trainee" | "unsure";
interface Answers { host?: Host; category?: Category; months?: number }

const ICON = {
  search: <path d="M11 4a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm9 16-4-4" />,
  chat: <path d="M5 5h14v10H9l-4 4V5Z" />,
  doc: <path d="M7 3h7l4 4v14H7V3Zm7 0v4h4M10 12h5M10 16h5" />,
  compass: <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm3.5 5.5-2 5-5 2 2-5 5-2Z" />,
  cap: <path d="M3 9l9-4 9 4-9 4-9-4Zm4 2v4c0 1.5 2.5 3 5 3s5-1.5 5-3v-4" />,
  briefcase: <path d="M4 8h16v11H4V8Zm5 0V5h6v3M4 13h16" />,
  help: <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm-2.5 7a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V15m0 2.5v.5" />,
  clock: <path d="M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18Zm0 4v5l3 2" />,
};
const Icon = ({ name }: { name: keyof typeof ICON }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[name]}</svg>
);

const STEPS = [
  { key: "host", tab: "Host", title: "Where are you with a host company?", sub: "Pick what fits today. Interest from a company is not the same as an offer.",
    options: [
      { v: "looking", t: "Still looking", d: "No host company yet", i: "search" },
      { v: "talking", t: "Talking to companies", d: "Applications or interviews, no offer", i: "chat" },
      { v: "offer", t: "I have a written offer", d: "A host confirmed in writing", i: "doc" },
      { v: "unsure", t: "Just exploring", d: "Seeing if a J-1 is right for me", i: "compass" },
    ] },
  { key: "category", tab: "Program", title: "Which J-1 category interests you?", sub: "This is your preference. A designated sponsor decides which category fits you.",
    options: [
      { v: "intern", t: "J-1 Intern", d: "Internship program", i: "cap" },
      { v: "trainee", t: "J-1 Trainee", d: "Training program", i: "briefcase" },
      { v: "unsure", t: "Not sure yet", d: "Compare both later", i: "help" },
    ] },
  { key: "months", tab: "Length", title: "How long would you like to stay?", sub: "Sponsors set their own minimum and maximum lengths.",
    options: [3, 6, 12, 18].map((m) => ({ v: String(m), t: `${m} months`, d: m <= 6 ? "Shorter program" : "Longer program", i: "clock" as const })) },
] as const;

const PLAN: Record<Host, string[]> = {
  looking: ["Set up your résumé and track every application", "Check which sponsors accept placements you find yourself", "Compare sponsor costs before you commit"],
  talking: ["Track each application, reply, and next step", "Check which sponsors accept placements you find yourself", "Compare sponsor costs before an offer arrives"],
  offer: ["Record your host's offer with evidence", "Find sponsors whose policies fit your placement", "Prepare the training plan and sponsor documents"],
  unsure: ["See every step of the J-1 process, in order", "Compare what designated sponsors charge", "Decide with clear costs before you commit"],
};

export default function StartCheck({ signedIn }: { signedIn: boolean }) {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const go = (n: number) => { setStep(n); requestAnimationFrame(() => heading.current?.focus()); };
  const pick = (key: string, v: string) => {
    setA((prev) => ({ ...prev, [key]: key === "months" ? Number(v) : v }));
    go(step + 1);
  };
  const done = step >= STEPS.length;
  const cur = done ? null : STEPS[step];
  const value = cur ? String(a[cur.key as keyof Answers] ?? "") : "";
  const cat = a.category === "trainee" ? "trainee" : "intern";
  const months = a.months ?? 6;
  const sponsorsHref = `/sponsors?category=${cat}&months=${months}`;

  return (
    <div className="lp-check">
      <div className="lp-check-top">
        <ol className="lp-check-tabs" aria-label="Steps">
          {[...STEPS.map((s) => s.tab), "Your plan"].map((t, i) => (
            <li key={t}>
              <button type="button" className={i === step ? "on" : i < step ? "done" : ""} disabled={i > step} onClick={() => go(i)} aria-current={i === step ? "step" : undefined}>{t}</button>
            </li>
          ))}
        </ol>
        <span className="lp-check-note">About 20 seconds · nothing is saved</span>
      </div>
      <div className="lp-check-bar"><div style={{ width: `${(Math.min(step, STEPS.length) / STEPS.length) * 100}%` }} /></div>

      {cur ? (
        <div>
          <h3 ref={heading} tabIndex={-1} className="lp-check-h">{cur.title}</h3>
          <p className="lp-check-sub">{cur.sub}</p>
          <div className={`lp-check-grid n${cur.options.length}`} role="radiogroup" aria-label={cur.title}>
            {cur.options.map((o) => (
              <button key={o.v} type="button" role="radio" aria-checked={value === o.v} className={`lp-opt${value === o.v ? " on" : ""}`} onClick={() => pick(cur.key, o.v)}>
                <span className="lp-opt-icon"><Icon name={o.i} /></span>
                <span className="lp-opt-t">{o.t}</span>
                <span className="lp-opt-d">{o.d}</span>
                <span className="lp-opt-radio" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h3 ref={heading} tabIndex={-1} className="lp-check-h">Here&apos;s where PathWise starts for you</h3>
          <p className="lp-check-sub">
            {a.category === "unsure" ? "J-1 Intern or Trainee" : `J-1 ${cat === "intern" ? "Intern" : "Trainee"}`}, about {months} months. Your full roadmap comes from a short questionnaire after you create a free account.
          </p>
          <ul className="lp-check-plan">
            {PLAN[a.host ?? "unsure"].map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="lp-ctas">
            <Link className="btn lp-btn-lg" href={signedIn ? "/journey" : "/signup"}>{signedIn ? "Open My Journey" : "Build My Journey — Free"}</Link>
            <Link className="btn ghost lp-btn-lg" href={sponsorsHref}>See sponsor costs for {months} months</Link>
          </div>
          <button type="button" className="lp-linkbtn" onClick={() => { setA({}); go(0); }}>Start over</button>
        </div>
      )}
    </div>
  );
}

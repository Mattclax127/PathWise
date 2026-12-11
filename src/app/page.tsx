import type { Metadata } from "next";
import Link from "next/link";
import JourneyPreview from "@/components/landing/JourneyPreview";
import SponsorSnapshot from "@/components/landing/SponsorSnapshot";
import StartCheck from "@/components/landing/StartCheck";
import { SITE } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "PathWise | Plan your J-1 internship with clear costs and steps",
  description:
    "An independent planning platform for J-1 Intern and Trainee applicants. Compare designated sponsors, understand your costs, prepare applications, and track every step.",
};

/** Every claim below matches what is built today. "Sample data" and "Planned" labels are deliberate. */
const TRUST = [
  { t: "Independent", d: "Not a sponsor, agency, or law firm", c: "blue" },
  { t: "Sourced fees", d: "From each sponsor's own fee page, dated", c: "amber" },
  { t: "No guesswork", d: "Unknown costs shown as unknown", c: "mint" },
  { t: "Free today", d: "No paid plan, no payment details", c: "coral" },
];

const TOOLS: { t: string; s: "Live" | "Sample data" | "Planned" }[] = [
  { t: "Sponsor comparison", s: "Live" }, { t: "Résumé and applications", s: "Live" }, { t: "Document and visa checklist", s: "Live" },
  { t: "Relocation checklist", s: "Live" }, { t: "Employer listings", s: "Sample data" }, { t: "Budget planner", s: "Planned" },
];

const ABOUT = [
  { t: "No partnerships", d: "PathWise has no deals with sponsors, placement agencies, or employers, and is not paid to show anyone first.", c: "blue" },
  { t: "How fees are collected", d: "Each fee comes from the sponsor's own published fee page and shows the date it was checked.", c: "amber" },
  { t: "Honest about gaps", d: "Features are marked Live, Sample data, or Planned, and unknown costs stay unknown.", c: "mint" },
];

const FAQ: { q: string; a: string }[] = [
  { q: "Is PathWise a J-1 sponsor or placement agency?", a: "No. PathWise is an independent planning tool. Only a designated sponsor can accept you into a program and issue the DS-2019, and only the U.S. government decides visas." },
  { q: "Can PathWise guarantee a host, sponsor approval, or a visa?", a: "No. Employers decide whether to host you, sponsors decide eligibility and acceptance, and consular officers decide visas. PathWise helps you prepare and keep track." },
  { q: "How accurate are the sponsor costs?", a: "Each fee comes from the sponsor's own published fee page and shows the date we checked it. When a cost is not published or depends on your country or student status, we show \"at least\" instead of a total. Always confirm with the sponsor." },
  { q: "What does PathWise cost, and what do I pay others?", a: "There is no paid plan today and no payment details are requested. Sponsor program fees, SEVIS and visa fees, insurance, travel, and living costs are paid directly to those providers, not to PathWise. Optional help from a person may come later; it has no price or date." },
  { q: "Are the job listings real?", a: "Not yet. Employer listings in PathWise today are clearly labelled fictional samples so you can try the workflow." },
];

export default async function Home() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const primaryHref = user ? "/journey" : "/signup";
  const primaryLabel = user ? "Open My Journey" : "Build My Journey — Free";
  const f = SITE.founder;
  // The founder version appears automatically once a name and story are filled in src/lib/site.ts.
  const hasFounder = !!f.name && f.story.length > 0;
  const contact = SITE.contactEmail
    ? <p className="muted">Questions or feedback: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a></p>
    : null;

  return (
    <div className="lp">
      {/* Hero */}
      <section className="lp-hero">
        <div className="lp-wrap lp-hero-grid">
          <div>
            <p className="lp-eyebrow">For J-1 Intern and Trainee applicants</p>
            <h1 className="lp-h1">Your U.S. internship. <span className="lp-accent">Without the guesswork.</span></h1>
            <p className="lp-lede">Compare J-1 sponsors, understand your costs, prepare applications, and navigate your journey with personalized tools that put you in control.</p>
            <div className="lp-ctas">
              <Link className="btn lp-btn-lg" href={primaryHref}>{primaryLabel}</Link>
              <a className="btn ghost lp-btn-lg" href="#start">Find your starting point</a>
            </div>
          </div>
          <div className="lp-mosaic">
            {[[0, 1], [2, 3], [4, 5]].map((col, c) => (
              <div className="lp-mosaic-col" key={c}>
                {col.map((i) => {
                  const p = SITE.heroPhotos[i];
                  return (
                    <figure className={`lp-tile lp-tile-${i + 1}`} key={i}>
                      {p?.src
                        // eslint-disable-next-line @next/next/no-img-element
                        ? <img src={p.src} alt={p.alt} loading={i < 2 ? "eager" : "lazy"} />
                        : <span className="lp-tile-empty" aria-hidden="true">Photo {i + 1}</span>}
                      {p?.src && p.credit && <figcaption>{p.credit}</figcaption>}
                    </figure>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div className="lp-wrap">
          <ul className="lp-trust" aria-label="Why you can trust PathWise">
            {TRUST.map((x) => (
              <li key={x.t}><span className={`lp-dot ${x.c}`} aria-hidden="true" /><span><strong>{x.t}</strong><span>{x.d}</span></span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Sponsor costs */}
      <section className="lp-section lp-sky" aria-labelledby="fees-h">
        <div className="lp-wrap">
          <p className="lp-kicker">Sponsor costs</p>
          <h2 id="fees-h" className="lp-h2">See what sponsors charge, and what&apos;s still unknown</h2>
          <p className="lp-sub">Your price and eligibility depend on your program, length, country, and situation.</p>
          <SponsorSnapshot supabase={supabase} />
        </div>
      </section>

      {/* How it works */}
      <section className="lp-section" aria-labelledby="how-h">
        <div className="lp-wrap lp-how">
          <div>
            <p className="lp-kicker">How it works</p>
            <h2 id="how-h" className="lp-h2">One plan, from first search to arrival</h2>
            <ol className="lp-steps">
              <li><span className="lp-num blue">1</span><span><strong>Answer a few questions</strong>About two minutes. Change your answers any time.</span></li>
              <li><span className="lp-num amber">2</span><span><strong>Get your personal roadmap</strong>Six stages with only the steps that apply to you.</span></li>
              <li><span className="lp-num mint">3</span><span><strong>Compare, prepare, and track</strong>Sponsor and government decisions stay &ldquo;awaiting&rdquo; until they really happen.</span></li>
            </ol>
            <ul className="lp-tools" aria-label="Tools and their status">
              {TOOLS.map((x) => <li key={x.t}>{x.t} <span className={`lp-tag ${x.s === "Live" ? "live" : x.s === "Planned" ? "planned" : "preview"}`}>{x.s}</span></li>)}
            </ul>
          </div>
          <JourneyPreview />
        </div>
      </section>

      {/* Starter check */}
      <section className="lp-section lp-band" id="start" aria-labelledby="start-h">
        <div className="lp-wrap">
          <h2 id="start-h" className="lp-h2 lp-on-band">Find your starting point</h2>
          <p className="lp-sub lp-on-band">Three quick questions. See where PathWise would start for you.</p>
          <StartCheck signedIn={!!user} />
        </div>
      </section>

      {/* About + FAQ */}
      <section className="lp-section" aria-labelledby="faq-h">
        <div className="lp-wrap lp-end">
          {hasFounder ? (
            <div className="lp-about">
              <div className="lp-photo">
                {f.photoSrc
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={f.photoSrc} alt={`Photo of ${f.name}`} />
                  : <span>{String(f.name).slice(0, 1)}</span>}
              </div>
              <div>
                <p className="lp-kicker">Who&apos;s behind PathWise</p>
                <p className="lp-about-name">{f.name}{f.role ? `, ${f.role}` : ""}</p>
                {f.story.map((p, i) => <p key={i} className="muted">{p}</p>)}
                <p className="muted">PathWise is independent. It has no partnerships with sponsors, placement agencies, or employers.</p>
                {contact}
              </div>
            </div>
          ) : (
            <div className="lp-about-box">
              <p className="lp-kicker">About PathWise</p>
              <h2 className="lp-h3">An independent planner, built for applicants</h2>
              <ul className="lp-about-list">
                {ABOUT.map((x) => <li key={x.t}><span className={`lp-dot ${x.c}`} aria-hidden="true" /><span><strong>{x.t}</strong><span>{x.d}</span></span></li>)}
              </ul>
              {contact}
            </div>
          )}
          <div>
            <h2 id="faq-h" className="lp-h2">Questions</h2>
            <div className="lp-faq">
              {FAQ.map((item) => <details key={item.q}><summary>{item.q}</summary><p className="muted">{item.a}</p></details>)}
            </div>
          </div>
        </div>
      </section>

      <section className="lp-legal" aria-label="Important information">
        <div className="lp-wrap">
          <p>PathWise is an independent planning tool. It is not a designated J-1 sponsor, placement agency, employer, or law firm, and does not provide legal or immigration advice. It does not guarantee employer acceptance, sponsor approval, DS-2019 issuance, or visa approval: sponsors decide program eligibility under U.S. Department of State rules, and U.S. consular officers decide visas. Fees come from public sources on the dates shown, may change, and are estimates for comparison only. Confirm current fees, requirements, and eligibility with the sponsor and on official government websites.</p>
        </div>
      </section>
    </div>
  );
}

"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { estimate } from "@/lib/sponsors/compare";
import { matchSponsor } from "@/lib/sponsors/match";
import { formatCents } from "@/lib/sponsors/money";
import type { Category, GovFee, SponsorBundle } from "@/lib/sponsors/types";

/** Interactive quick comparison for the landing page. Same verified data and cost engine as /sponsors.
 *  Sponsors stay in alphabetical order: nothing is ranked or called cheapest here. */
const MONTHS = [3, 6, 12, 18];
const EDUCATION = [
  { v: "", t: "Not set" },
  { v: "current_student", t: "Current student" },
  { v: "recent_graduate", t: "Recent graduate" },
  { v: "graduate_with_experience", t: "Graduate with experience" },
];

export default function SponsorQuick({ bundles, gov }: { bundles: SponsorBundle[]; gov: GovFee[] }) {
  const [category, setCategory] = useState<Category>("intern");
  const [months, setMonths] = useState(6);
  const [education, setEducation] = useState("");

  const rows = useMemo(() => bundles
    .filter((b) => b.sponsor_programs.some((p) => p.category === category))
    .map((b) => ({
      b,
      cost: estimate(b, gov, { category, months, residence: null, education: education || null }),
      outside: matchSponsor(b, { category, months, careerField: "other" }).duration === "outside",
    })), [bundles, gov, category, months, education]);

  const govFees = gov.filter((g) => g.included_in_comparison && g.applies_to_categories.includes(category) && g.amount_cents !== null);
  const label = `J-1 ${category === "intern" ? "Intern" : "Trainee"}, ${months} months${education ? `, ${EDUCATION.find((e) => e.v === education)?.t.toLowerCase()}` : ""}`;

  return (
    <div className="lp-panel">
      <div className="lp-q-controls">
        <div className="lp-q-group" role="radiogroup" aria-label="Program">
          <span className="lp-q-label">Program</span>
          <div className="lp-seg">
            {(["intern", "trainee"] as const).map((c) => (
              <button key={c} type="button" role="radio" aria-checked={category === c} className={category === c ? "on" : ""} onClick={() => setCategory(c)}>
                {c === "intern" ? "Intern" : "Trainee"}
              </button>
            ))}
          </div>
        </div>
        <div className="lp-q-group" role="radiogroup" aria-label="Program length">
          <span className="lp-q-label">Length</span>
          <div className="lp-seg">
            {MONTHS.map((m) => (
              <button key={m} type="button" role="radio" aria-checked={months === m} className={months === m ? "on" : ""} onClick={() => setMonths(m)}>
                {m} mo
              </button>
            ))}
          </div>
        </div>
        <div className="lp-q-group">
          <label className="lp-q-label" htmlFor="lp-q-ed">Student status</label>
          <select id="lp-q-ed" className="lp-q-select" value={education} onChange={(e) => setEducation(e.target.value)}>
            {EDUCATION.map((e) => <option key={e.v} value={e.v}>{e.t}</option>)}
          </select>
        </div>
      </div>

      <div className="row lp-q-head">
        <p style={{ margin: 0, fontWeight: 600 }} aria-live="polite">{label}</p>
        <span className="lp-live">Live from our sponsor records</span>
      </div>
      <div className="lp-table-wrap">
        <table className="lp-table">
          <thead><tr><th scope="col">Sponsor</th><th scope="col">Estimated required costs</th><th scope="col">Fee source</th></tr></thead>
          <tbody>
            {rows.length === 0 && <tr><td colSpan={3} className="muted">No verified {category} programs in our records yet.</td></tr>}
            {rows.map(({ b, cost, outside }) => (
              <tr key={b.id}>
                <th scope="row">{b.name}</th>
                <td>
                  {cost.complete
                    ? <><strong>{formatCents(cost.totalCents)}</strong> <span className="chip ok">Complete estimate</span></>
                    : cost.floorCents > 0
                      ? <><strong>At least {formatCents(cost.floorCents)}</strong> <span className="chip warn">Incomplete, not a total</span></>
                      : <><strong>Depends on your details</strong> <span className="chip warn">Not published or varies</span></>}
                  {outside && <span className="lp-q-flag">{months} months is outside this sponsor&apos;s published length range</span>}
                </td>
                <td className="muted">{cost.sourceUrl ? <><a href={cost.sourceUrl} target="_blank" rel="noreferrer">Sponsor fee page</a>, checked {cost.verifiedAt}</> : "No verified fee schedule for these details"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="lp-notes">
        <li>Estimates add the sponsor&apos;s published program fee to required government fees{govFees.length ? ` (${govFees.map((g) => `${g.label.split(" (")[0]} ${formatCents(g.amount_cents)}`).join(", ")})` : ""}, without counting anything twice.</li>
        <li>&ldquo;At least&rdquo; means some required costs are unknown, so the real total will be higher. Some sponsors also price by country.</li>
        <li>Sponsors are listed alphabetically. Housing, travel, and living costs are not included, and sponsors may change fees at any time.</li>
      </ul>
      <p style={{ margin: "12px 0 0" }}><Link className="btn ghost" href={`/sponsors?category=${category}&months=${months}`}>Add your country and field for a closer match</Link></p>
    </div>
  );
}

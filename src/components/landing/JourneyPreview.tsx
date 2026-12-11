import { SECTIONS } from "@/lib/journey/types";

/** Static, restrained preview of the journey interface. Example progress only; no user data. */
const EXAMPLE: Record<string, { state: "done" | "next" | "waiting" | "later"; note: string }> = {
  profile_eligibility: { state: "done", note: "Profile details gathered" },
  employer_journey: { state: "next", note: "Next: submit your first application" },
  sponsor_journey: { state: "waiting", note: "Waiting on the sponsor's reply" },
  document_preparation: { state: "later", note: "Unlocks after sponsor steps" },
  visa_application: { state: "later", note: "SEVIS, DS-160, appointment" },
  arrival_relocation: { state: "later", note: "Budget, housing, travel" },
};
const STATE_LABEL = { done: "Done", next: "Your next step", waiting: "Awaiting third party", later: "Later" } as const;

export default function JourneyPreview() {
  return (
    <figure className="lp-preview" aria-labelledby="lp-preview-cap">
      <svg className="lp-road" viewBox="0 0 600 40" aria-hidden="true" preserveAspectRatio="none">
        <path d="M0 30 C 120 4, 220 4, 300 20 S 480 36, 600 10" fill="none" stroke="#C9D7EC" strokeWidth="6" strokeLinecap="round" />
        <path d="M0 30 C 120 4, 220 4, 300 20" fill="none" stroke="#2B6CEB" strokeWidth="6" strokeLinecap="round" />
      </svg>
      <ol className="lp-stages">
        {SECTIONS.map((s, i) => {
          const ex = EXAMPLE[s.key];
          return (
            <li key={s.key} className={`lp-stage ${ex.state}`}>
              <span className="pwm-num" aria-hidden="true">{i + 1}</span>
              <span>
                <strong>{s.label}</strong>
                <span className="lp-stage-note">{STATE_LABEL[ex.state]} · {ex.note}</span>
              </span>
            </li>
          );
        })}
      </ol>
      <figcaption id="lp-preview-cap" className="muted">Illustration with example progress. Your own journey is built from your answers, and signed-in users can also view it as an illustrated map.</figcaption>
    </figure>
  );
}

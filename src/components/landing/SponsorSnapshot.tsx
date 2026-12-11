import Link from "next/link";
import type { SupabaseClient } from "@supabase/supabase-js";
import { loadSponsorData } from "@/lib/sponsors/data";
import SponsorQuick from "./SponsorQuick";

/** Loads the same verified sponsor data as /sponsors and hands it to the interactive quick comparison. */
export default async function SponsorSnapshot({ supabase }: { supabase: SupabaseClient }) {
  const { bundles, gov, error } = await loadSponsorData(supabase);

  if (error || bundles.length === 0) {
    return (
      <div className="lp-panel">
        <p style={{ margin: 0 }}><strong>The live sponsor data could not be loaded right now.</strong></p>
        <p className="muted" style={{ margin: "6px 0 0" }}>You can still open the <Link href="/sponsors">sponsor comparison</Link> directly.</p>
      </div>
    );
  }
  return <SponsorQuick bundles={bundles} gov={gov} />;
}

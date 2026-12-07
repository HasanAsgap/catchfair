"use client";

import { useCatches } from "../../lib/store";
import PricePanel from "../../components/PricePanel";

export default function Prices() {
  const { catches } = useCatches();
  return (
    <>
      <h1>Price reference</h1>
      <p className="lede">
        The fair price for each species today is the <strong>median</strong>{" "}
        of today&apos;s listings. A median — not an average — so one very high
        or very low listing cannot move the reference. Fishers and buyers both
        see the same number.
      </p>
      <div className="panel">
        <PricePanel catches={catches} />
      </div>
      <p className="notice">
        The reference updates every time a fisher posts a catch. &quot;vs
        yesterday&quot; compares today&apos;s median with yesterday&apos;s
        median from the same market.
      </p>
    </>
  );
}

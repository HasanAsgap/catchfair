"use client";

import Link from "next/link";
import { useCatches } from "../lib/store";
import { totalKgAvailable } from "../lib/data";
import CatchCard from "../components/CatchCard";
import PricePanel from "../components/PricePanel";

export default function Home() {
  const { catches, reserve } = useCatches();
  const available = catches.filter((c) => c.status === "available");

  return (
    <>
      <section className="hero">
        <h1>Today&apos;s catch, fairly priced.</h1>
        <p>
          Small-scale fishers in Lekok, Pasuruan list what they caught this
          morning. Buyers reserve it directly — no middleman setting the price
          in the dark. The price reference below is the median of today&apos;s
          listings, so everyone sees a fair price.
        </p>
        <div className="cta-row">
          <Link className="btn" href="/post">
            Post today&apos;s catch
          </Link>
          <Link className="btn secondary" href="/prices">
            See price reference
          </Link>
        </div>
      </section>

      <p className="lede">
        {available.length} listings available ·{" "}
        {totalKgAvailable(catches)} kg on the board today · prices in
        Indonesian rupiah (IDR) per kg.
      </p>

      <h2>Today&apos;s price reference</h2>
      <div className="panel">
        <PricePanel catches={catches} />
      </div>

      <h2>Today&apos;s catch</h2>
      <div className="grid">
        {catches.map((c) => (
          <CatchCard key={c.id} item={c} onReserve={reserve} />
        ))}
      </div>

      <p className="notice">
        Demo data: the fishers and catches above are fictional examples. Real
        fishers from the KUB Nelayan &quot;Bintang Sejahtera&quot; community
        replace them at launch. Reservations are free and paid in cash on
        pickup — no payment is taken in the app.
      </p>
    </>
  );
}

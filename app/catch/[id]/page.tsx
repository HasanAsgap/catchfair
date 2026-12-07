"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useCatches } from "../../../lib/store";
import { speciesById } from "../../../lib/data";
import { formatIDR, formatKg, formatTime } from "../../../lib/format";
import PricePanel from "../../../components/PricePanel";

export default function CatchDetail() {
  const params = useParams();
  const id = String(params.id);
  const { catches, reserve } = useCatches();
  const item = catches.find((c) => c.id === id);

  if (!item) {
    return (
      <>
        <h1>Catch not found</h1>
        <p className="lede">
          This listing may have been removed.{" "}
          <Link href="/">Back to today&apos;s catch</Link>.
        </p>
      </>
    );
  }

  const sp = speciesById(item.speciesId);
  return (
    <>
      <h1>
        {sp.emoji} {sp.nameId} · {sp.nameEn}
      </h1>
      <p style={{ fontSize: 26, fontWeight: 800 }}>
        {formatIDR(item.pricePerKgIdr)}{" "}
        <span style={{ fontSize: 15, fontWeight: 400 }}>/ kg</span>
      </p>
      <p className="meta">
        {formatKg(item.kg)} · {item.fisher} · {item.landingSite} · caught{" "}
        {formatTime(item.caughtAt)} WIB
      </p>
      <p>{item.notes}</p>
      <p>
        <span className={`badge ${item.status}`}>{item.status}</span>
      </p>
      {item.status === "available" ? (
        <button className="btn" onClick={() => reserve(item.id)}>
          Reserve this catch
        </button>
      ) : (
        <p className="notice">
          This catch is {item.status}. Browse today&apos;s board for what is
          still available.
        </p>
      )}
      <h2>Fair price check</h2>
      <div className="panel">
        <PricePanel catches={catches} />
      </div>
      <p>
        <Link href="/">← Back to today&apos;s catch</Link>
      </p>
      <p className="notice">
        Reservation is free. You pay in cash when you pick the fish up — no
        payment is taken in the app.
      </p>
    </>
  );
}

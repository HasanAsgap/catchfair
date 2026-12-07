"use client";

import Link from "next/link";
import { speciesById, type CatchItem } from "../lib/data";
import { formatIDR, formatKg, formatTime } from "../lib/format";

export default function CatchCard({
  item,
  onReserve,
}: {
  item: CatchItem;
  onReserve?: (id: string) => void;
}) {
  const sp = speciesById(item.speciesId);
  return (
    <article className="card">
      <div className="row">
        <h3>
          <span className="species">{sp.emoji}</span> {sp.nameId}{" "}
          <span style={{ color: "var(--muted)", fontWeight: 400 }}>
            · {sp.nameEn}
          </span>
        </h3>
        <span className={`badge ${item.status}`}>{item.status}</span>
      </div>
      <p className="price">
        {formatIDR(item.pricePerKgIdr)}
        <span style={{ fontSize: 14, fontWeight: 400 }}> / kg</span>
      </p>
      <p className="meta">
        {formatKg(item.kg)} available · {item.fisher} · {item.landingSite} ·
        caught {formatTime(item.caughtAt)} WIB
      </p>
      <p>{item.notes}</p>
      <div className="row">
        <Link href={`/catch/${item.id}`}>Details →</Link>
        {item.status === "available" && onReserve && (
          <button className="btn" onClick={() => onReserve(item.id)}>
            Reserve
          </button>
        )}
      </div>
    </article>
  );
}

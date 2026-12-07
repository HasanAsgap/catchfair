"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { SPECIES, type CatchItem } from "../../lib/data";
import { useCatches } from "../../lib/store";

export default function PostCatch() {
  const router = useRouter();
  const { addCatch } = useCatches();
  const [speciesId, setSpeciesId] = useState("tongkol");
  const [fisher, setFisher] = useState("");
  const [kg, setKg] = useState("");
  const [price, setPrice] = useState("");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const item: CatchItem = {
      id: `c-${Date.now()}`,
      speciesId,
      fisher: fisher.trim() || "Anonymous fisher",
      landingSite: "Lekok, Pasuruan",
      kg: Math.max(1, Number(kg) || 1),
      pricePerKgIdr: Math.max(1000, Number(price) || 1000),
      caughtAt: new Date().toISOString(),
      status: "available",
      notes: notes.trim(),
    };
    addCatch(item);
    setDone(true);
    setTimeout(() => router.push("/"), 1200);
  };

  return (
    <>
      <h1>Post today&apos;s catch</h1>
      <p className="lede">
        List what you caught this morning. Buyers see it on the board and can
        reserve it. Your price is public — and it feeds the transparent price
        reference.
      </p>
      {done ? (
        <p className="notice">
          ✓ Your catch is on the board. Taking you back to today&apos;s
          catch…
        </p>
      ) : (
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="species">Species</label>
            <select
              id="species"
              value={speciesId}
              onChange={(e) => setSpeciesId(e.target.value)}
            >
              {SPECIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.emoji} {s.nameId} — {s.nameEn}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="fisher">Your name</label>
            <input
              id="fisher"
              value={fisher}
              onChange={(e) => setFisher(e.target.value)}
              placeholder="e.g. Slamet"
            />
          </div>
          <div className="field">
            <label htmlFor="kg">Kilograms available</label>
            <input
              id="kg"
              inputMode="numeric"
              value={kg}
              onChange={(e) => setKg(e.target.value)}
              placeholder="e.g. 40"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="price">Price per kg (IDR)</label>
            <input
              id="price"
              inputMode="numeric"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 28000"
              required
            />
            <p className="hint">
              Check the price reference first — the median is the fair price
              today.
            </p>
          </div>
          <div className="field">
            <label htmlFor="notes">Notes (optional)</label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Fresh this morning, iced on the boat…"
              rows={3}
            />
          </div>
          <button className="btn" type="submit">
            Post catch
          </button>
        </form>
      )}
      <p className="notice">
        Round 1 demo: listings are stored in your browser (localStorage).
        Round 2 moves storage to the Amplify PostgreSQL database with
        sign-in, so listings are shared and real.
      </p>
    </>
  );
}

// CatchFair data model + seed data + price-reference math.
// Pure functions only — no browser or network access here, so this file is
// safe to import from server and client components alike.
// NOTE: seed fishers/catches are fictional demo data. Real fishers from the
// KUB Nelayan "Bintang Sejahtera" community replace them at launch.

export type CatchStatus = "available" | "reserved" | "sold";

export interface CatchItem {
  id: string;
  speciesId: string;
  fisher: string;
  landingSite: string;
  kg: number;
  pricePerKgIdr: number;
  caughtAt: string; // ISO date-time
  status: CatchStatus;
  notes: string;
}

export interface Species {
  id: string;
  nameId: string; // Indonesian name
  nameEn: string; // English gloss
  emoji: string;
}

export const SPECIES: Species[] = [
  { id: "tongkol", nameId: "Tongkol", nameEn: "Skipjack tuna", emoji: "🐟" },
  { id: "cakalang", nameId: "Cakalang", nameEn: "Skipjack (cakalang)", emoji: "🐟" },
  { id: "layang", nameId: "Layang", nameEn: "Scad", emoji: "🐠" },
  { id: "kembung", nameId: "Kembung", nameEn: "Mackerel", emoji: "🐠" },
  { id: "selar", nameId: "Selar", nameEn: "Yellowstripe scad", emoji: "🐠" },
  { id: "teri", nameId: "Teri", nameEn: "Anchovy", emoji: "🐟" },
  { id: "cumi", nameId: "Cumi", nameEn: "Squid", emoji: "🦑" },
  { id: "udang", nameId: "Udang", nameEn: "Shrimp", emoji: "🦐" },
  { id: "bandeng", nameId: "Bandeng", nameEn: "Milkfish", emoji: "🐟" },
  { id: "kakap", nameId: "Kakap", nameEn: "Snapper", emoji: "🐟" },
];

export function speciesById(id: string): Species {
  return (
    SPECIES.find((s) => s.id === id) ?? {
      id,
      nameId: id,
      nameEn: id,
      emoji: "🐟",
    }
  );
}

// Fictional demo fishers (common first names only). Real community members
// replace these at launch; no real person's data is used in the demo.
export const SEED_CATCHES: CatchItem[] = [
  { id: "c1", speciesId: "tongkol", fisher: "Slamet", landingSite: "Lekok, Pasuruan", kg: 42, pricePerKgIdr: 28000, caughtAt: "2026-12-07T05:30:00+07:00", status: "available", notes: "Fresh this morning, iced on the boat." },
  { id: "c2", speciesId: "cakalang", fisher: "Sugeng", landingSite: "Lekok, Pasuruan", kg: 35, pricePerKgIdr: 32000, caughtAt: "2026-12-07T05:10:00+07:00", status: "available", notes: "Whole fish, 1–2 kg each." },
  { id: "c3", speciesId: "layang", fisher: "Mulyadi", landingSite: "Lekok, Pasuruan", kg: 60, pricePerKgIdr: 18000, caughtAt: "2026-12-07T04:50:00+07:00", status: "available", notes: "Good for frying. Sold by the kilo." },
  { id: "c4", speciesId: "kembung", fisher: "Sari", landingSite: "Lekok, Pasuruan", kg: 25, pricePerKgIdr: 24000, caughtAt: "2026-12-07T06:00:00+07:00", status: "reserved", notes: "Reserved by a warung, pickup 09:00." },
  { id: "c5", speciesId: "cumi", fisher: "Budi", landingSite: "Lekok, Pasuruan", kg: 18, pricePerKgIdr: 55000, caughtAt: "2026-12-07T05:40:00+07:00", status: "available", notes: "Cleaned on request." },
  { id: "c6", speciesId: "udang", fisher: "Slamet", landingSite: "Lekok, Pasuruan", kg: 12, pricePerKgIdr: 68000, caughtAt: "2026-12-07T05:20:00+07:00", status: "available", notes: "Medium size, head-on." },
  { id: "c7", speciesId: "teri", fisher: "Sugeng", landingSite: "Lekok, Pasuruan", kg: 80, pricePerKgIdr: 15000, caughtAt: "2026-12-07T04:40:00+07:00", status: "available", notes: "Sun-dried available too, ask for price." },
  { id: "c8", speciesId: "kakap", fisher: "Mulyadi", landingSite: "Lekok, Pasuruan", kg: 9, pricePerKgIdr: 85000, caughtAt: "2026-12-07T06:10:00+07:00", status: "available", notes: "Two fish, about 4.5 kg each." },
  { id: "c9", speciesId: "tongkol", fisher: "Budi", landingSite: "Lekok, Pasuruan", kg: 30, pricePerKgIdr: 26000, caughtAt: "2026-12-07T05:00:00+07:00", status: "sold", notes: "Sold out before 08:00." },
  { id: "c10", speciesId: "bandeng", fisher: "Sari", landingSite: "Lekok, Pasuruan", kg: 22, pricePerKgIdr: 30000, caughtAt: "2026-12-07T05:50:00+07:00", status: "available", notes: "Boneless on request (+Rp5.000/kg)." },
];

// Yesterday's reference medians (seed only, so the trend column has a
// baseline). In production these come from the database, not a constant.
export const YESTERDAY_MEDIAN_IDR: Record<string, number> = {
  tongkol: 27000,
  cakalang: 32000,
  layang: 17000,
  kembung: 25000,
  selar: 20000,
  teri: 14000,
  cumi: 52000,
  udang: 65000,
  bandeng: 29000,
  kakap: 82000,
};

export interface PriceRef {
  speciesId: string;
  listings: number;
  medianIdr: number;
  minIdr: number;
  maxIdr: number;
  yesterdayMedianIdr: number | null;
  changePct: number | null;
}

function median(values: number[]): number {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? Math.round((sorted[mid - 1] + sorted[mid]) / 2)
    : sorted[mid];
}

/** Transparent price reference: median price/kg per species from today's
 *  available + reserved listings. Median (not mean) so one outlier cannot
 *  move the reference price. */
export function priceReference(catches: CatchItem[]): PriceRef[] {
  const bySpecies = new Map<string, number[]>();
  for (const c of catches) {
    if (c.status === "sold") continue;
    const list = bySpecies.get(c.speciesId) ?? [];
    list.push(c.pricePerKgIdr);
    bySpecies.set(c.speciesId, list);
  }
  const refs: PriceRef[] = [];
  for (const [speciesId, prices] of bySpecies) {
    const med = median(prices);
    const y = YESTERDAY_MEDIAN_IDR[speciesId] ?? null;
    refs.push({
      speciesId,
      listings: prices.length,
      medianIdr: med,
      minIdr: Math.min(...prices),
      maxIdr: Math.max(...prices),
      yesterdayMedianIdr: y,
      changePct: y ? Math.round(((med - y) / y) * 1000) / 10 : null,
    });
  }
  return refs.sort((a, b) => b.listings - a.listings);
}

export function totalKgAvailable(catches: CatchItem[]): number {
  return catches
    .filter((c) => c.status === "available")
    .reduce((sum, c) => sum + c.kg, 0);
}

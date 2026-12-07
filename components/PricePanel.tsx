import { priceReference, speciesById, type CatchItem } from "../lib/data";
import { formatIDR } from "../lib/format";

/** Transparent price reference table: median price/kg per species from
 *  today's listings. Median, not mean, so one outlier cannot move it. */
export default function PricePanel({ catches }: { catches: CatchItem[] }) {
  const refs = priceReference(catches);
  if (refs.length === 0) {
    return <p className="notice">No listings yet today.</p>;
  }
  return (
    <table>
      <thead>
        <tr>
          <th>Species</th>
          <th className="num">Median / kg</th>
          <th className="num">Range / kg</th>
          <th className="num">Listings</th>
          <th className="num">vs yesterday</th>
        </tr>
      </thead>
      <tbody>
        {refs.map((r) => {
          const sp = speciesById(r.speciesId);
          return (
            <tr key={r.speciesId}>
              <td>
                {sp.emoji} {sp.nameId}{" "}
                <span style={{ color: "var(--muted)" }}>({sp.nameEn})</span>
              </td>
              <td className="num">
                <strong>{formatIDR(r.medianIdr)}</strong>
              </td>
              <td className="num">
                {formatIDR(r.minIdr)} – {formatIDR(r.maxIdr)}
              </td>
              <td className="num">{r.listings}</td>
              <td className="num">
                {r.changePct === null ? (
                  "—"
                ) : r.changePct > 0 ? (
                  <span className="up">▲ {r.changePct}%</span>
                ) : r.changePct < 0 ? (
                  <span className="down">▼ {Math.abs(r.changePct)}%</span>
                ) : (
                  "±0%"
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

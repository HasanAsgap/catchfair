export function formatIDR(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatKg(kg: number): string {
  return `${kg} kg`;
}

export function formatTime(iso: string): string {
  const d = new Date(iso);
  // Times are shown in WIB (Asia/Jakarta) to match the "WIB" label in the UI.
  // Without an explicit timeZone the browser's local zone is used, which
  // shows UTC times in this VM — 7 hours behind WIB.
  return d.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Jakarta",
  });
}

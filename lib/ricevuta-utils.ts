export const INPS_THRESHOLD_CENTS = 500000;
export const BOLLO_THRESHOLD_CENTS = 7747;
export const BOLLO_CENTS = 200;

export function parseEuroCents(value: string): number | null {
  const match = /^(\d{1,9})(?:[,.](\d{1,2}))?$/.exec(value.trim());
  if (!match) return null;
  return Number(match[1]) * 100 + Number((match[2] ?? "").padEnd(2, "0"));
}

export function calculateRicevuta(
  grossCents: number,
  previousCents: number,
  withholding: boolean,
) {
  const withholdingCents = withholding ? Math.round(grossCents * 0.2) : 0;
  return {
    withholdingCents,
    netCents: grossCents - withholdingCents,
    bolloRequired: grossCents > BOLLO_THRESHOLD_CENTS,
    exceedsThreshold: previousCents + grossCents > INPS_THRESHOLD_CENTS,
  };
}

export function formatEuroCents(cents: number): string {
  return new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

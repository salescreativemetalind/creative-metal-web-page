export const INCONEL_718_DENSITY_KG_M3 = 8190;

export function calculateInconel718RoundBarWeight(
  diameterMm: number,
  lengthM: number,
  quantity: number,
  ratePerKg?: number,
) {
  const diameter = Number(diameterMm);
  const length = Number(lengthM);
  const count = Number(quantity);
  const rate = ratePerKg === undefined ? undefined : Number(ratePerKg);

  if (![diameter, length, count].every(Number.isFinite) || diameter <= 0 || length <= 0 || !Number.isInteger(count) || count <= 0) return null;
  if (rate !== undefined && (!Number.isFinite(rate) || rate < 0)) return null;

  const weightPerMetre = Math.PI * diameter ** 2 * INCONEL_718_DENSITY_KG_M3 / 4_000_000;
  const weightPerPiece = weightPerMetre * length;
  const totalWeight = weightPerPiece * count;
  const estimatedCost = rate === undefined ? undefined : totalWeight * rate;

  if (![weightPerMetre, weightPerPiece, totalWeight].every(Number.isFinite)) return null;
  if (estimatedCost !== undefined && !Number.isFinite(estimatedCost)) return null;

  return { density: INCONEL_718_DENSITY_KG_M3, weightPerMetre, weightPerPiece, totalWeight, estimatedCost };
}

export const CARBON_STEEL_DENSITY_KG_M3 = 7850;

export function calculateCarbonSteelPipeWeight(
  outsideDiameterMm: number,
  wallThicknessMm: number,
  lengthMetres: number,
  quantity: number,
  ratePerKg?: number,
) {
  const od = Number(outsideDiameterMm);
  const wall = Number(wallThicknessMm);
  const length = Number(lengthMetres);
  const count = Number(quantity);
  const rate = ratePerKg === undefined ? undefined : Number(ratePerKg);

  if (![od, wall, length].every(Number.isFinite) || od <= 0 || wall <= 0 || length <= 0) return null;
  if (wall >= od / 2 || !Number.isInteger(count) || count <= 0) return null;
  if (rate !== undefined && (!Number.isFinite(rate) || rate < 0)) return null;

  const weightPerMetre = Math.PI * wall * (od - wall) * CARBON_STEEL_DENSITY_KG_M3 / 1_000_000;
  const weightPerPipe = weightPerMetre * length;
  const totalWeight = weightPerPipe * count;
  const estimatedCost = rate === undefined ? undefined : totalWeight * rate;

  if (![weightPerMetre, weightPerPipe, totalWeight].every(Number.isFinite)) return null;
  if (estimatedCost !== undefined && !Number.isFinite(estimatedCost)) return null;

  return { density: CARBON_STEEL_DENSITY_KG_M3, weightPerMetre, weightPerPipe, totalWeight, estimatedCost };
}

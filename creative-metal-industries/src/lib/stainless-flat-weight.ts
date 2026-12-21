export const STAINLESS_DENSITIES = {
  "304": 7930,
  "304L": 7930,
  "316": 7980,
  "316L": 7980,
  "430": 7700,
} as const;

export type StainlessGrade = keyof typeof STAINLESS_DENSITIES;

export function calculateStainlessFlatWeight(
  grade: StainlessGrade,
  lengthMm: number,
  widthMm: number,
  thicknessMm: number,
  quantity: number,
  ratePerKg?: number,
) {
  return calculateFlatWeight(STAINLESS_DENSITIES[grade], lengthMm, widthMm, thicknessMm, quantity, ratePerKg);
}

export function calculateDuplexPlateWeight(lengthMm: number, widthMm: number, thicknessMm: number, quantity: number, ratePerKg?: number) {
  // Nominal density of duplex 2205 in kg/m³, for theoretical plate weights.
  const result = calculateFlatWeight(7800, lengthMm, widthMm, thicknessMm, quantity, ratePerKg);
  return result && { weightPerPlate: result.weightPerSheet, totalWeight: result.totalWeight, estimatedCost: result.estimatedCost };
}

function calculateFlatWeight(density: number, lengthMm: number, widthMm: number, thicknessMm: number, quantity: number, ratePerKg?: number) {
  const dimensions = [lengthMm, widthMm, thicknessMm].map(Number);
  const count = Number(quantity);
  const rate = ratePerKg === undefined ? undefined : Number(ratePerKg);

  if (!density || !dimensions.every(Number.isFinite) || dimensions.some((value) => value <= 0) || !Number.isInteger(count) || count <= 0) return null;
  if (rate !== undefined && (!Number.isFinite(rate) || rate < 0)) return null;

  const weightPerSheet = dimensions[0] * dimensions[1] * dimensions[2] * density / 1_000_000_000;
  const totalWeight = weightPerSheet * count;
  if (![weightPerSheet, totalWeight].every(Number.isFinite)) return null;

  const estimatedCost = rate === undefined ? undefined : totalWeight * rate;
  if (estimatedCost !== undefined && !Number.isFinite(estimatedCost)) return null;

  return { density, weightPerSheet, totalWeight, estimatedCost };
}

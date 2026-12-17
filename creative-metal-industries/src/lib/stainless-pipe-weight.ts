export const PIPE_GRADE_DENSITIES = {
  "304": 7930,
  "304L": 7930,
  "316": 7980,
  "316L": 7980,
} as const;

export type PipeGrade = keyof typeof PIPE_GRADE_DENSITIES;

export function calculateStainlessPipeWeight(
  grade: PipeGrade,
  outsideDiameterMm: number,
  wallThicknessMm: number,
  lengthMetres: number,
  quantity: number,
  ratePerKg?: number,
) {
  const density = PIPE_GRADE_DENSITIES[grade];
  const od = Number(outsideDiameterMm);
  const wall = Number(wallThicknessMm);
  const length = Number(lengthMetres);
  const count = Number(quantity);
  const rate = ratePerKg === undefined ? undefined : Number(ratePerKg);

  if (!density || ![od, wall, length].every(Number.isFinite) || od <= 0 || wall <= 0 || length <= 0) return null;
  if (wall >= od / 2 || !Number.isInteger(count) || count <= 0) return null;
  if (rate !== undefined && (!Number.isFinite(rate) || rate < 0)) return null;

  const weightPerMetre = Math.PI * wall * (od - wall) * density / 1_000_000;
  const weightPerLength = weightPerMetre * length;
  const totalWeight = weightPerLength * count;
  const estimatedCost = rate === undefined ? undefined : totalWeight * rate;

  if (![weightPerMetre, weightPerLength, totalWeight].every(Number.isFinite)) return null;
  if (estimatedCost !== undefined && !Number.isFinite(estimatedCost)) return null;

  return { density, weightPerMetre, weightPerLength, totalWeight, estimatedCost };
}

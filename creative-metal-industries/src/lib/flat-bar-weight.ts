export function calculateFlatBarWeight(
  widthMm: number,
  thicknessMm: number,
  lengthM: number,
  quantity: number,
  ratePerKg?: number,
) {
  const width = Number(widthMm);
  const thickness = Number(thicknessMm);
  const length = Number(lengthM);
  const count = Number(quantity);
  const rate = ratePerKg === undefined ? undefined : Number(ratePerKg);

  if (![width, thickness, length, count].every(Number.isFinite) || width <= 0 || thickness <= 0 || length <= 0 || !Number.isInteger(count) || count <= 0) return null;
  if (rate !== undefined && (!Number.isFinite(rate) || rate < 0)) return null;

  const area = width * thickness;
  const weightPerMetre = area * 0.00785;
  const weightPerBar = weightPerMetre * length;
  const totalWeight = weightPerBar * count;
  if (![area, weightPerMetre, weightPerBar, totalWeight].every(Number.isFinite)) return null;

  const estimatedCost = rate === undefined ? undefined : totalWeight * rate;
  if (estimatedCost !== undefined && !Number.isFinite(estimatedCost)) return null;

  return { area, weightPerMetre, weightPerBar, totalWeight, estimatedCost };
}

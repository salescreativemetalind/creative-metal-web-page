export function calculateBeamWeight(
  nominalMassKgPerM: number,
  lengthM: number,
  quantity: number,
  ratePerKg?: number,
) {
  const mass = Number(nominalMassKgPerM);
  const length = Number(lengthM);
  const count = Number(quantity);
  const rate = ratePerKg === undefined ? undefined : Number(ratePerKg);

  if (![mass, length, count].every(Number.isFinite) || mass <= 0 || length <= 0 || !Number.isInteger(count) || count <= 0) return null;
  if (rate !== undefined && (!Number.isFinite(rate) || rate < 0)) return null;

  const weightPerBeam = mass * length;
  const totalWeight = weightPerBeam * count;
  if (![weightPerBeam, totalWeight].every(Number.isFinite)) return null;

  const estimatedCost = rate === undefined ? undefined : totalWeight * rate;
  if (estimatedCost !== undefined && !Number.isFinite(estimatedCost)) return null;

  return { weightPerBeam, totalWeight, estimatedCost };
}

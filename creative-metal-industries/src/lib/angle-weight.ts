export function calculateIdealAngleWeight(legA: number, legB: number, thickness: number) {
  const a = Number(legA);
  const b = Number(legB);
  const t = Number(thickness);

  if (![a, b, t].every(Number.isFinite) || a <= 0 || b <= 0 || t <= 0 || t >= Math.min(a, b)) {
    return null;
  }

  const area = t * (a + b - t);
  return { area, weight: area * 0.00785 };
}

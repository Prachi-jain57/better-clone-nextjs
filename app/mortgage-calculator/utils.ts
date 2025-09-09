export function monthlyPayment(principal: number, annualRatePct: number, years: number) {
  const n = years * 12;
  const r = (annualRatePct / 100) / 12;
  if (r === 0) return principal / n;
  const m = principal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  return m;
}

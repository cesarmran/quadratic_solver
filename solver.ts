
import { Complex, NotQuadraticError, solveQuadratic } from "./quadratic_function";

function fmtComplex(z: Complex, decimals = 2): string {
  const re = Number.isFinite(z.re) ? z.re.toFixed(decimals) : "NaN";
  const absIm = Math.abs(z.im);
  if (absIm < 1e-12) return re; // es prácticamente real
  const sign = z.im >= 0 ? "+" : "-";
  return `${re} ${sign} ${absIm.toFixed(decimals)}i`;
}

export type SolveResult = { r1: string; r2: string };

export function solveAndFormat(
  a: number,
  b: number,
  c: number,
  decimals = 2
): SolveResult {
  const { x1, x2 } = solveQuadratic(a, b, c);
  return { r1: fmtComplex(x1, decimals), r2: fmtComplex(x2, decimals) };
}

export { NotQuadraticError };

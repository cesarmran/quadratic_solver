export type Complex = { re: number; im: number };

export class NotQuadraticError extends Error {
  constructor() {
    super("No es una ecuación de segundo grado (a = 0).");
  }
}

export function solveQuadratic(
  a: number,
  b: number,
  c: number
): { x1: Complex; x2: Complex } {
  if (a === 0) throw new NotQuadraticError();

  const D = b * b - 4 * a * c;

  if (D >= 0) {
    const sqrtD = Math.sqrt(D);
    return {
      x1: { re: (-b + sqrtD) / (2 * a), im: 0 },
      x2: { re: (-b - sqrtD) / (2 * a), im: 0 },
    };
  } else {
    const re = -b / (2 * a);
    const im = Math.sqrt(-D) / (2 * a);
    return {
      x1: { re, im },
      x2: { re, im: -im },
    };
  }
}

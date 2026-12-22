export interface Complex {
  re: number;
  im: number;
}

export function complexAdd(a: Complex, b: Complex): Complex {
  return { re: a.re + b.re, im: a.im + b.im };
}

export function complexSub(a: Complex, b: Complex): Complex {
  return { re: a.re - b.re, im: a.im - b.im };
}

export function complexMul(a: Complex, b: Complex): Complex {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

export function complexConj(z: Complex): Complex {
  return { re: z.re, im: -z.im };
}

export function complexModulusSq(z: Complex): number {
  return z.re * z.re + z.im * z.im;
}

export function complexModulus(z: Complex): number {
  return Math.sqrt(complexModulusSq(z));
}

export function complexDiv(a: Complex, b: Complex): Complex {
  const denom = complexModulusSq(b);
  if (denom === 0) {
    throw new Error('Division by zero complex number');
  }
  const num = complexMul(a, complexConj(b));
  return { re: num.re / denom, im: num.im / denom };
}

export function complexFromPolar(r: number, thetaRad: number): Complex {
  return {
    re: r * Math.cos(thetaRad),
    im: r * Math.sin(thetaRad),
  };
}

export function applyMatrix4x4(
  matrix: Complex[][],
  state: [Complex, Complex, Complex, Complex]
): [Complex, Complex, Complex, Complex] {
  const out: Complex[] = [
    { re: 0, im: 0 },
    { re: 0, im: 0 },
    { re: 0, im: 0 },
    { re: 0, im: 0 },
  ];
  for (let r = 0; r < 4; r++) {
    let acc: Complex = { re: 0, im: 0 };
    for (let c = 0; c < 4; c++) {
      acc = complexAdd(acc, complexMul(matrix[r][c], state[c]));
    }
    out[r] = acc;
  }
  return out as [Complex, Complex, Complex, Complex];
}

export function stateProbabilities4(state: [Complex, Complex, Complex, Complex]): number[] {
  return state.map((amp) => Number(complexModulusSq(amp).toFixed(6)));
}

export function blochCoordinates(thetaRad: number, phiRad: number): {
  x: number;
  y: number;
  z: number;
  alpha: Complex;
  beta: Complex;
  p0: number;
  p1: number;
} {
  const halfTheta = thetaRad / 2;
  const alpha: Complex = { re: Math.cos(halfTheta), im: 0 };
  const beta: Complex = {
    re: Math.cos(phiRad) * Math.sin(halfTheta),
    im: Math.sin(phiRad) * Math.sin(halfTheta),
  };
  const x = Math.sin(thetaRad) * Math.cos(phiRad);
  const y = Math.sin(thetaRad) * Math.sin(phiRad);
  const z = Math.cos(thetaRad);
  return {
    x,
    y,
    z,
    alpha,
    beta,
    p0: complexModulusSq(alpha),
    p1: complexModulusSq(beta),
  };
}

export function gcdSteps(a: number, b: number): { q: number; a: number; b: number; rem: number }[] {
  const steps: { q: number; a: number; b: number; rem: number }[] = [];
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const q = Math.floor(x / y);
    const rem = x % y;
    steps.push({ q, a: x, b: y, rem });
    x = y;
    y = rem;
  }
  return steps;
}

export function modPow(base: number, exp: number, mod: number): number {
  if (mod === 1) return 0;
  let result = 1;
  let b = ((base % mod) + mod) % mod;
  let e = exp;
  while (e > 0) {
    if (e % 2 === 1) {
      result = (result * b) % mod;
    }
    e = Math.floor(e / 2);
    b = (b * b) % mod;
  }
  return result;
}

export function shorPeriodSequence(a: number, N: number, maxSteps = 16): {
  sequence: { x: number; val: number }[];
  period: number;
} {
  const sequence: { x: number; val: number }[] = [];
  let period = 0;
  for (let x = 0; x <= maxSteps; x++) {
    const val = modPow(a, x, N);
    sequence.push({ x, val });
    if (x > 0 && val === 1 && period === 0) {
      period = x;
    }
  }
  return { sequence, period };
}

export function continuedFractionCoeffs(numerator: number, denominator: number): {
  coeffs: number[];
  convergents: { p: number; q: number }[];
} {
  const coeffs: number[] = [];
  let a = numerator;
  let b = denominator;
  while (b !== 0) {
    const q = Math.floor(a / b);
    coeffs.push(q);
    const rem = a % b;
    a = b;
    b = rem;
  }
  const convergents: { p: number; q: number }[] = [];
  let pPrev2 = 0,
    pPrev1 = 1;
  let qPrev2 = 1,
    qPrev1 = 0;
  for (const c of coeffs) {
    const p = c * pPrev1 + pPrev2;
    const q = c * qPrev1 + qPrev2;
    convergents.push({ p, q });
    pPrev2 = pPrev1;
    pPrev1 = p;
    qPrev2 = qPrev1;
    qPrev1 = q;
  }
  return { coeffs, convergents };
}

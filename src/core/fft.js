import { Complex } from './complex.js';

function validateSamples(samples) {
  if (!Array.isArray(samples)) {
    throw new TypeError('samples must be an array of Complex numbers');
  }
  if (samples.length === 0) {
    throw new RangeError('samples must not be empty');
  }
  for (const sample of samples) {
    if (!(sample instanceof Complex)) {
      throw new TypeError('each sample must be a Complex number');
    }
  }
}

function validateRadix2(samples) {
  validateSamples(samples);
  if (!Number.isInteger(Math.log2(samples.length))) {
    throw new RangeError('FFT sample count must be a power of two');
  }
}

function twiddle(k, n) {
  const angle = -2 * Math.PI * k / n;
  return new Complex(Math.cos(angle), Math.sin(angle));
}

/** Direct discrete Fourier transform, O(n²); useful as a small-input reference. */
export function dft(samples) {
  validateSamples(samples);
  const n = samples.length;
  return samples.map((_, k) => {
    let sum = new Complex(0, 0);
    for (let j = 0; j < n; j++) {
      sum = sum.add(samples[j].multiply(twiddle(k * j, n)));
    }
    return sum;
  });
}

function transform(samples) {
  const n = samples.length;
  if (n === 1) {
    return [samples[0]];
  }
  const even = [], odd = [];
  for (let j = 0; j < n; j += 2) {
    even.push(samples[j]);
    odd.push(samples[j + 1]);
  }
  const e = transform(even), o = transform(odd);
  const output = new Array(n);
  for (let k = 0; k < n / 2; k++) {
    const rotated = twiddle(k, n).multiply(o[k]);
    output[k] = e[k].add(rotated);
    output[k + n / 2] = e[k].subtract(rotated);
  }
  return output;
}

/** Recursive radix-2 Cooley–Tukey FFT, O(n log n), without changing the input. */
export function fft(samples) {
  validateRadix2(samples);
  return transform(samples);
}

/** Inverse FFT: conjugate, transform, conjugate again and divide by n. */
export function ifft(samples) {
  validateRadix2(samples);
  return transform(samples.map(value => value.conjugate()))
    .map(value => value.conjugate().scale(1 / samples.length));
}

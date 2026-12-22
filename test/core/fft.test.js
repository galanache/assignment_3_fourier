import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Complex } from '../../src/core/complex.js';
import { dft, fft, ifft } from '../../src/core/fft.js';

const real = values => values.map(value => new Complex(value, 0));

function assertClose(actual, expected) {
  assert.equal(actual.length, expected.length);
  for (let k = 0; k < expected.length; k++) {
    assert.ok(Math.abs(actual[k].real - expected[k].real) < 1e-9, `real bin ${k}`);
    assert.ok(Math.abs(actual[k].imaginary - expected[k].imaginary) < 1e-9, `imaginary bin ${k}`);
  }
}

test('constant and impulse signals have known spectra', () => {
  assertClose(fft(real([2, 2, 2, 2])), real([8, 0, 0, 0]));
  assertClose(fft(real([1, 0, 0, 0])), real([1, 1, 1, 1]));
  assertClose(dft(real([2, 2, 2])), real([6, 0, 0]));
});

test('one sample is its own forward and inverse transform', () => {
  const input = [new Complex(3, -4)];
  for (const operation of [dft, fft, ifft]) {
    assertClose(operation(input), input);
    assert.notEqual(operation(input), input);
  }
});

test('radix-2 matches direct DFT across multiple complex signal sizes', () => {
  for (const n of [2, 4, 8, 16, 32]) {
    const input = Array.from({ length: n }, (_, j) => new Complex(j % 5 - 2, Math.sin(j)));
    const original = input.slice();
    assertClose(fft(input), dft(input));
    assertClose(ifft(fft(input)), input);
    assert.deepEqual(input, original);
  }
});

test('frequency orientation uses the negative-angle forward convention', () => {
  const signal = [new Complex(1, 0), new Complex(0, 1), new Complex(-1, 0), new Complex(0, -1)];
  assertClose(fft(signal), real([0, 4, 0, 0]));
  assertClose(ifft(real([0, 4, 0, 0])), signal);
});

test('validation rejects malformed, sparse, and empty arrays', () => {
  for (const operation of [dft, fft, ifft]) {
    for (const invalid of [null, 1, 'samples', [1], [new Complex(1, 0), undefined], new Array(2)]) {
      assert.throws(() => operation(invalid), TypeError);
    }
    assert.throws(() => operation([]), RangeError);
  }
});

test('radix-2 operations reject non-power-of-two lengths; DFT supports them', () => {
  const input = real([1, 0, 0]);
  assert.throws(() => fft(input), RangeError);
  assert.throws(() => ifft(input), RangeError);
  assertClose(dft(input), real([1, 1, 1]));
});

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { Complex } from '../../src/core/complex.js';

test('stores finite components and remains immutable', () => {
  const value = new Complex(2, -3);
  assert.equal(value.real, 2);
  assert.equal(value.imaginary, -3);
  assert.throws(() => { value.real = 0; }, TypeError);
  assert.throws(() => { value.imaginary = 0; }, TypeError);
});

test('validates both constructor components', () => {
  for (const invalid of ['2', true, null, undefined]) {
    assert.throws(() => new Complex(invalid, 0), TypeError);
    assert.throws(() => new Complex(0, invalid), TypeError);
  }
  for (const invalid of [NaN, Infinity, -Infinity]) {
    assert.throws(() => new Complex(invalid, 0), RangeError);
    assert.throws(() => new Complex(0, invalid), RangeError);
  }
});

test('addition and subtraction act component by component', () => {
  const first = new Complex(2, 3);
  const second = new Complex(-4, 5);
  assert.deepEqual(first.add(second), new Complex(-2, 8));
  assert.deepEqual(first.subtract(second), new Complex(6, -2));
  assert.deepEqual(first, new Complex(2, 3));
  assert.deepEqual(second, new Complex(-4, 5));
});

test('multiplication expands brackets and replaces i squared by -1', () => {
  assert.deepEqual(new Complex(2, 3).multiply(new Complex(-4, 5)), new Complex(-23, -2));
  assert.deepEqual(new Complex(0, 1).multiply(new Complex(0, 1)), new Complex(-1, 0));
});

test('scaling and conjugation have the expected geometric effect', () => {
  const value = new Complex(2, -3);
  assert.deepEqual(value.scale(-2), new Complex(-4, 6));
  assert.deepEqual(value.conjugate(), new Complex(2, 3));
  assert.deepEqual(value.conjugate().conjugate(), value);
  assert.throws(() => value.scale('2'), TypeError);
  assert.throws(() => value.scale(Infinity), RangeError);
});

test('binary arithmetic rejects unsupported operand types', () => {
  const value = new Complex(2, 3);
  for (const invalid of [4, null, { real: 2, imaginary: 3 }]) {
    assert.throws(() => value.add(invalid), TypeError);
    assert.throws(() => value.subtract(invalid), TypeError);
    assert.throws(() => value.multiply(invalid), TypeError);
  }
});

test('arithmetic does not silently store non-finite results', () => {
  const value = new Complex(Number.MAX_VALUE, 0);
  assert.throws(() => value.add(value), RangeError);
  assert.throws(() => value.scale(2), RangeError);
});

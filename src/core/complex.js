function requireFiniteNumber(value, name) {
  if (typeof value !== 'number') {
    throw new TypeError(`${name} must be a number`);
  }
  if (!Number.isFinite(value)) {
    throw new RangeError(`${name} must be finite`);
  }
}

function requireComplex(value) {
  if (!(value instanceof Complex)) {
    throw new TypeError('operand must be a Complex number');
  }
}

/** An immutable number of the form real + imaginary * i, with finite components. */
export class Complex {
  /** Create a complex number from its real and imaginary components. */
  constructor(real, imaginary) {
    requireFiniteNumber(real, 'real');
    requireFiniteNumber(imaginary, 'imaginary');
    this.real = real;
    this.imaginary = imaginary;
    Object.freeze(this);
  }

  /** Add two complex numbers. */
  add(other) {
    requireComplex(other);
    return new Complex(this.real + other.real, this.imaginary + other.imaginary);
  }

  /** Subtract another complex number. */
  subtract(other) {
    requireComplex(other);
    return new Complex(this.real - other.real, this.imaginary - other.imaginary);
  }

  /** Multiply two complex numbers using i² = -1. */
  multiply(other) {
    requireComplex(other);
    return new Complex(
      this.real * other.real - this.imaginary * other.imaginary,
      this.real * other.imaginary + this.imaginary * other.real,
    );
  }

  /** Multiply both components by a finite real number. */
  scale(factor) {
    requireFiniteNumber(factor, 'factor');
    return new Complex(this.real * factor, this.imaginary * factor);
  }

  /** Return the complex conjugate (reflect across the real axis). */
  conjugate() {
    return new Complex(this.real, -this.imaginary);
  }
}

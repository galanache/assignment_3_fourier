# Frequency Studio

An independent implementation of Problem Solving Methods Assignment 3: using Fourier transforms to work with contours, sounds and images. This repository starts from scratch.

## Status

The math core contains immutable complex numbers, elementary arithmetic, a direct discrete Fourier transform (DFT), and a recursive radix-2 FFT and inverse FFT. **The visual application is not implemented yet.**

The DFT uses the negative-angle forward convention and accepts any non-empty array of `Complex` values. The FFT uses the same convention, splitting even and odd samples recursively and combining them with complex rotations in O(n log n) time; FFT and inverse FFT require a power-of-two sample count. IFFT uses conjugation and divides by the sample count. Transforms do not mutate their inputs; extreme input whose arithmetic overflows is rejected by the finite-number checks.

Verified on December 22, 2026: 13 tests passed; 100% measured line and branch coverage of the current math implementation. FFT matches the independent direct DFT and round-trip IFFT recovers the input to floating-point tolerance.

## Reproduce the current tests

Install Node.js 24 LTS (or a newer compatible version) from the official Node.js distribution. There are no external packages to install for this increment. From this repository's directory:

```sh
npm test
npm run test:coverage
```

Without npm, run the underlying commands:

```sh
node --test
node --test --experimental-test-coverage --test-coverage-include="src/core/**/*.js" --test-coverage-include="src/services/**/*.js" --test-coverage-include-all --test-coverage-lines=99 --test-coverage-branches=99
```

The coverage command enforces 99% line and branch coverage of the math and service source files, including unimported files. HTML coverage reports, generated API documentation, reproducible GUI instructions and an illustrated user manual are planned at later milestones.

## Architecture

- `src/core/`: independent mathematical primitives and algorithms; no user-interface or file-decoding dependencies.
- `src/services/` (planned): validate application inputs and coordinate mathematical operations.
- `src/ui/` (planned): browser interface for input, visualization and feedback.
- `test/`: independent tests for core logic and, later, services and integration flows.

## Next steps

- [x] Complex arithmetic.
- [x] Implement and independently test the radix-2 FFT and inverse FFT, including a direct DFT reference for small inputs.
- [ ] Polynomial multiplication, two-dimensional FFT and convolution benchmark.
- [ ] Contour extraction, epicycle drawing, audio processing, approximate source separation and image compression.
- [ ] Browser interface, integration tests, complete documentation, coverage reports and study guide.

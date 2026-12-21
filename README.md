# Frequency Studio

An independent implementation of Problem Solving Methods Assignment 3: using Fourier transforms to work with contours, sounds and images. This repository starts from scratch.

## Status

Initial math-only increment: immutable complex numbers, elementary arithmetic and finite-number checks. **The FFT and the visual application are not implemented yet.**

Verified initial increment: 7 tests passed; 100% measured line and branch coverage of the current math implementation.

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
- [ ] Implement and independently test the radix-2 FFT and inverse FFT, including a direct DFT reference for small inputs.
- [ ] Polynomial multiplication, two-dimensional FFT and convolution benchmark.
- [ ] Contour extraction, epicycle drawing, audio processing, approximate source separation and image compression.
- [ ] Browser interface, integration tests, complete documentation, coverage reports and study guide.

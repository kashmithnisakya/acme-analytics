# Working in this repository

- Every metric is a function in `src/metrics.js` that takes plain numbers or arrays and returns a number.
- A metric never divides by zero: when there is nothing to measure it returns 0.
- Each metric has tests in `test/metrics.test.js`, including the empty case.
- Run `npm test` before you finish, and keep it passing.

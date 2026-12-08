'use strict';

function pipe(...fns) {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('Усі аргументи мають бути функціями');
    }
  }

  return (value) => fns.reduce((result, fn) => fn(result), value);
}

const inc = (x) => x + 1;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

const first = pipe(inc, twice, cube);
const second = pipe(inc, inc);

console.log(first(5));
console.log(second(7));

try {
  pipe(inc, 7, cube);
} catch (error) {
  console.log(error.message);
}

module.exports = { pipe };

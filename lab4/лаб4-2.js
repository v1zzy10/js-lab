'use strict';

function max(matrix) {
  let biggest = -Infinity;
  for (const row of matrix) {
    for (const value of row) {
      if (value > biggest) {
        biggest = value;
      }
    }
  }
  return biggest;
}

const matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

console.log(max(matrix));

module.exports = { max };

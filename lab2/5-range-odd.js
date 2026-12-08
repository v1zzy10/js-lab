'use strict';

const rangeOdd = (start, end) => {
  const result = [];
  for (let n = start; n <= end; n++) {
    if (n % 2 !== 0) {
      result.push(n);
    }
  }
  return result;
};

module.exports = { rangeOdd };

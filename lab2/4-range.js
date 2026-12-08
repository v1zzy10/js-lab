'use strict';

const range = (start, end) => {
  const result = [];
  for (let n = start; n <= end; n++) {
    result.push(n);
  }
  return result;
};

module.exports = { range };

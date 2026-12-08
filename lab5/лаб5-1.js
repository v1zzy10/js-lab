'use strict';

function seq(...functions) {
  function next(value) {
    if (typeof value === 'number') {
      let result = value;
      for (let i = functions.length - 1; i >= 0; i--) {
        result = functions[i](result);
      }
      return result;
    }
    functions.push(value);
    return next;
  }
  return next;
}

console.log(seq((x) => x + 7)((x) => x * 2)(5));
console.log(seq((x) => x * 2)((x) => x + 7)(5));
console.log(
  seq((x) => x + 1)((x) => x * 2)((x) => x / 3)((x) => x - 4)(7),
);

module.exports = { seq };

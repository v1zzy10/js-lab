'use strict';

function compose(...fns) {
  const errorHandlers = [];

  function composed(value) {
    let result = value;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        result = fns[i](result);
      }
    } catch (error) {
      for (let i = 0; i < errorHandlers.length; i++) {
        errorHandlers[i](error);
      }
      return undefined;
    }
    return result;
  }

  composed.on = function (event, handler) {
    if (event === 'error') {
      errorHandlers.push(handler);
    }
    return composed;
  };

  return composed;
}

const inc = (x) => x + 1;
const twice = (x) => x * 2;
const cube = (x) => x ** 3;

console.log(compose(inc, twice, cube)(5));
console.log(compose(inc, inc)(7));

function fail() {
  throw new Error('Помилка під час обчислення');
}

const f = compose(inc, fail, twice);
f.on('error', (error) => console.log(error.message));
console.log(f(5));

module.exports = { compose };

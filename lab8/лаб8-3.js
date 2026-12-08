'use strict';

function isType(value, Type) {
  if (Type === Number) {
    return typeof value === 'number';
  }
  if (Type === String) {
    return typeof value === 'string';
  }
  if (Type === Boolean) {
    return typeof value === 'boolean';
  }
  return value instanceof Type;
}

function contract(fn, ...types) {
  if (typeof fn !== 'function') {
    throw new TypeError('Перший аргумент має бути функцією');
  }
  if (types.length === 0) {
    throw new TypeError('Потрібно вказати тип результату');
  }

  const argumentTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];

  return function (...args) {
    if (args.length !== argumentTypes.length) {
      throw new TypeError('Кількість аргументів не відповідає контракту');
    }

    for (let i = 0; i < argumentTypes.length; i++) {
      if (!isType(args[i], argumentTypes[i])) {
        throw new TypeError('Невірний тип аргументу ' + (i + 1));
      }
    }

    const result = fn(...args);
    if (!isType(result, resultType)) {
      throw new TypeError('Невірний тип результату');
    }
    return result;
  };
}

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.log(addNumbers(2, 3));

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.log(concatStrings('Hello ', 'world!'));

module.exports = { contract };

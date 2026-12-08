'use strict';

function sumFor(...args) {
  let result = 0;
  for (let i = 0; i < args.length; i++) {
    result += args[i];
  }
  return result;
}

function sumForOf(...args) {
  let result = 0;
  for (const number of args) {
    result += number;
  }
  return result;
}

function sumWhile(...args) {
  let result = 0;
  let i = 0;
  while (i < args.length) {
    result += args[i];
    i++;
  }
  return result;
}

function sumDoWhile(...args) {
  if (args.length === 0) {
    return 0;
  }
  let result = 0;
  let i = 0;
  do {
    result += args[i];
    i++;
  } while (i < args.length);
  return result;
}

function sumReduce(...args) {
  return args.reduce((result, number) => result + number, 0);
}

const examples = [
  [1, 2, 3],
  [0],
  [],
  [1, -1, 1],
  [10, -1, -1, -1],
];

const sumFunctions = [sumFor, sumForOf, sumWhile, sumDoWhile, sumReduce];

for (const sum of sumFunctions) {
  console.log(sum.name, examples.map((args) => sum(...args)));
}

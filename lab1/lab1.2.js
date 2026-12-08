// 1л.2.js
// inc змінює поле n переданого об'єкта.
function inc(num) {
  num.n += 1;
}

const obj = { n: 23 };
inc(obj);
console.dir(obj);

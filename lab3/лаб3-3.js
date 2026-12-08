'use strict';

const ipToInt = (ip = '127.0.0.1') =>
  ip.split('.')
    .map(Number)
    .reduce((acc, octet) => (acc << 8) + octet, 0);

console.log(ipToInt());

module.exports = { ipToInt };

'use strict';

const fn = () => {
  const first = { name: 'Makar' };
  let second = { name: 'Initial' };
  first.name = 'Const object changed';
  second.name = 'Let object changed';
  second = { name: 'Replacement' };
  return { first, second };
};

module.exports = { fn };

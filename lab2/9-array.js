'use strict';

const phonebook = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Timur', phone: '+380661874632' },
  { name: 'Makar', phone: '+380501234567' },
];

function findPhoneByName(n) {
  for (const p of phonebook) if (p.name === n) return p.phone;
}

module.exports = { phonebook, findPhoneByName };

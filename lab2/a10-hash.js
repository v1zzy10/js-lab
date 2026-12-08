'use strict';

const phonebook = {
  'Marcus Aurelius': '+380445554433',
  Timur: '+380661874632',
  Makar: '+380501234567',
};

const findPhoneByName = (name) => phonebook[name];

module.exports = { phonebook, findPhoneByName };

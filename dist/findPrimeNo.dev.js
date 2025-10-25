"use strict";

function isPrime(num) {
  if (num < 2) return false;

  for (i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }

  return true;
}

function print(limit) {
  console.log("prime no up ".concat(limit, ":"));

  for (var _i = 2; _i <= limit; _i++) {
    if (isPrime(_i)) {
      console.log(_i);
    }
  }
}

print(40);
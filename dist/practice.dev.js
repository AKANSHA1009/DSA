"use strict";

function palindrome(arr) {
  var left = 0;
  var right = arr.length - 1;

  while (left < right) {
    if (arr[left] !== arr[right]) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}

var inputArray = [1, 2, 3, 3, 2];
var result = palindrome(inputArray);
console.log(result);
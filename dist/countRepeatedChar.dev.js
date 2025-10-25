"use strict";

//WAP to count the frequency of the repeated character
function countRepeatedChars(str) {
  str = str.toLowerCase(); // make it case-insensitive

  var freq = {};
  var result = ""; // Count frequency of each character

  var _iteratorNormalCompletion = true;
  var _didIteratorError = false;
  var _iteratorError = undefined;

  try {
    for (var _iterator = str[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
      var _char2 = _step.value;
      if (_char2 === " ") continue; // ignore spaces

      freq[_char2] = (freq[_char2] || 0) + 1;
    } // Collect only repeated characters

  } catch (err) {
    _didIteratorError = true;
    _iteratorError = err;
  } finally {
    try {
      if (!_iteratorNormalCompletion && _iterator["return"] != null) {
        _iterator["return"]();
      }
    } finally {
      if (_didIteratorError) {
        throw _iteratorError;
      }
    }
  }

  for (var _char in freq) {
    if (freq[_char] > 1) {
      result += "".concat(_char, "=").concat(freq[_char], "\n");
    }
  }

  return result;
}

var string = "Artificial Inteligence";
console.log(countRepeatedChars(string));
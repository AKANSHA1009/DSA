"use strict";

function reverseWords(sentence) {
  var word = '';
  var wordsArray = []; // Manually extract words one by one

  for (var i = 0; i <= sentence.length; i++) {
    var _char = sentence[i];

    if (_char === ' ' || i === sentence.length) {
      // Push the word when space or end of string is reached
      if (word.length > 0) {
        wordsArray.push(word);
        word = '';
      }
    } else {
      word += _char;
    }
  } // Manually reverse the array and form the result


  var result = '';

  for (var _i = wordsArray.length - 1; _i >= 0; _i--) {
    result += wordsArray[_i];

    if (_i > 0) {
      result += ' ';
    }
  }

  return result;
} // Example


var input = "My name is Akansha";
var output = reverseWords(input);
console.log(output); // Output: "Akansha is name My"
"use strict";

function compressString(str) {
  if (str.length === 0) return "";
  var compressed = "";
  var count = 1;

  for (var i = 1; i <= str.length; i++) {
    if (str[i] === str[i - 1]) {
      count++;
    } else {
      compressed += str[i - 1] + count;
      count = 1;
    }
  }

  return compressed;
}

console.log(compressString("aaabbccccd")); // Output: "a3b2c4d1"

console.log(compressString("abcd")); // Output: "a1b1c1d1"



// secondway
// function compressString(str) {
//   if (str.length === 0) return "";

//   const result = []; // Use array instead of string
//   let count = 1;

//   for (let i = 1; i <= str.length; i++) {
//     if (str[i] === str[i - 1]) {
//       count++;
//     } else {
//       result.push(str[i - 1] + count); // Append as string
//       count = 1;
//     }
//   }

//8   return result.join(""); // Join once at the end
// }

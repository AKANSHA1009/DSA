function toTitleCase(str) {
    // Split the string into words, apply the transformation to each word, and then join them back
    return str
        .split(' ') // Split the string into words
        .map(word => 
            word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() // Capitalize first letter, lowercase the rest
        )
        .join(' '); // Join the array back into a string with spaces
}

// Example usage:
console.log(toTitleCase("hello world! this is a test."));  // Output: "Hello World! This Is A Test."
console.log(toTitleCase("jaVaScript is awesome"));         // Output: "Javascript Is Awesome"
console.log(toTitleCase("a quick brown fox jumped over")); // Output: "A Quick Brown Fox Jumped Over"





//bruteforce
// function toTitleCaseBrute(str) {
//     let result = "";
//     let capitalizeNext = true;
  
//     for (let i = 0; i < str.length; i++) {
//       const char = str[i];
  
//       if (char === " ") {
//         result += char;
//         capitalizeNext = true;
//       } else if (capitalizeNext) {
//         result += char.toUpperCase();
//         capitalizeNext = false;
//       } else {
//         result += char.toLowerCase();
//       }
//     }
  
//     return result;
//   }
//   console.log(toTitleCaseBrute("welcome TO the world of CODE"));
//   // Output: "Welcome To The World Of Code"
    
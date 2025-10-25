function reverseWords(sentence) {
    let word = '';
    let wordsArray = [];

    // Manually extract words one by one
    for (let i = 0; i <= sentence.length; i++) {
        let char = sentence[i];

        if (char === ' ' || i === sentence.length) {
            // Push the word when space or end of string is reached
            if (word.length > 0) {
                wordsArray.push(word);
                word = '';
            }
        } else {
            word += char;
        }
    }

    // Manually reverse the array and form the result
    let result = '';
    for (let i = wordsArray.length - 1; i >= 0; i--) {
        result += wordsArray[i];
        if (i > 0) {
            result += ' ';
        }
    }

    return result;
}

// Example
let input = "My name is Akansha";
let output = reverseWords(input);
console.log(output);  // Output: "Akansha is name My"

//WAP to count the frequency of the repeated character

function countRepeatedChars(str) {
    str = str.toLowerCase(); // make it case-insensitive
    let freq = {};
    let result = "";

    // Count frequency of each character
    for (let char of str) {
        if (char === " ") continue; // ignore spaces
        freq[char] = (freq[char] || 0) + 1;
    }

    // Collect only repeated characters
    for (let char in freq) {
        if (freq[char] > 1) {
            result += `${char}=${freq[char]}\n`;
        }
    }

    return result;
}

let string = "Artificial Inteligence";
console.log(countRepeatedChars(string));

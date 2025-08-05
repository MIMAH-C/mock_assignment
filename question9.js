function countVowels(sentence) {
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let count = 0;
    for (let char of sentence.toLowerCase()) {
        if (vowels.includes(char)) count++;
    }
    return count;
}
console.log("Vowels:", countVowels("Hello World"));
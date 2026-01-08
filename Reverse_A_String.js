
const prompt = require("prompt-sync")();
const str = prompt()
function reverse(str) {
    var str1 = "";
    for (var ch of str) {
        str1 = ch + str1;
    }
    return str1
}

const str1 = reverse(str)
console.log(str1)
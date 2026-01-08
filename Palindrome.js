
const prompt = require("prompt-sync")();
const str = prompt()
function palindrome(str) {
    var str1 = "";
    for (var ch of str) {
        str1 = ch + str1;
    }
    return str1
}

const str1 = palindrome(str)
if(str1===str){
    console.log("true")
}
else{
    console.log('false')
}
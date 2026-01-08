
const prompt = require("prompt-sync")();
var input = prompt()
var str = input.split(' ')


function Capitalized(str){
    var strCapital = str.map(word=>word.charAt(0).toUpperCase()+word.slice(1))
    return strCapital
}

const capital = Capitalized(str)
console.log(capital)
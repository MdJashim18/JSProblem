
const prompt = require("prompt-sync")();
var input = Number(prompt())


function FactorialNumber(num){
    var fact = 1;
    for(var i=1;i<=num;i++){
        fact = fact*i;
    }
    return fact
}

const factorial = FactorialNumber(input)
console.log(factorial)
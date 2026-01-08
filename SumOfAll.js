
const prompt = require("prompt-sync")();
var input = prompt()
var arr = input.split(' ').map(Number)


function SumOfAll(arr){
    var sum = 0;
    for(var i of arr){
        sum = sum+i;
    }
    return sum
}

const Sum = SumOfAll(arr)
console.log(Sum)
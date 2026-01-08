
const prompt = require("prompt-sync")();
var input = prompt()
var arr = input.split(' ').map(Number)


function EvenNumber(arr){
    var even = [];
    for(var i of arr){
        if(i%2===0){
            even.push(i)
        }
    }
    return even
}

const Even = EvenNumber(arr)
console.log(Even)
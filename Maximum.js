
const prompt = require("prompt-sync")();
var input = prompt()
var arr = input.split(' ').map(Number)


function MaxNumber(arr){
    var mx = 0;
    for(var i of arr){
        if(i>=mx){
            mx = i;
        }
    }
    return mx
}

const max = MaxNumber(arr)
console.log(max)
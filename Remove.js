
const prompt = require("prompt-sync")();
var input = prompt()
var arr = input.split(' ').map(Number)


function removeDuplicate(arr){
    const uniqueNumber = [...new Set(arr)]
    return uniqueNumber
}

const UniqueArray = removeDuplicate(arr)
console.log(UniqueArray)
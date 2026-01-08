
const prompt = require("prompt-sync")();
var input = Number(prompt())


function PingPong(num){
    if(num%3===0 && num%5===0){
        console.log("PingPong")
    }
    else if(num%3===0){
        console.log("Ping")
    }
    else if(num%5===0){
        console.log("Pong")
    }
    else{
        console.log(num)
    }
}

PingPong(input)
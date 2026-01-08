const prompt = require("prompt-sync")();
const str = prompt()
function cntVowel(str) {
    var cnt = 0;
    for (var ch of str) {
        if(ch==='a' || ch==='e' || ch==='i' || ch==='o' || ch==='u'){
            cnt = cnt+1
        }
        else if(ch==='A' || ch==='E' || ch==='I' || ch==='O' || ch==='U'){
            cnt = cnt+1
        }
    }
    return cnt
}

const cnt = cntVowel(str)
console.log(cnt)
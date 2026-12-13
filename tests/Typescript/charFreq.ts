let sent='icici icici hdfc axis hdfc hdfc'
let arr=sent.split(' ')

let obj: { [key: string]: number } = {}

for(let c of arr){
    obj[c] = (obj[c] || 0) + 1
}
console.log(obj)

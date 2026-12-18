let ar=[2,3,1,4,7,7]

let largest=-Infinity
let secondLargest=-Infinity

for(let n of ar){
    if(n>largest){
        secondLargest=largest
        largest=n
    }
    else if(n>secondLargest && n!==largest){
        secondLargest=largest
    }
}
console.log(secondLargest)
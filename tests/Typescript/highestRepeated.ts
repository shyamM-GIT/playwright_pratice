let array=[2,4,5,5,6,2,2,4,5,5]

let count=0
let maxcount=0
let mostrepeated
for(let i=0;i<array.length;i++){
    for(let j=i;j<array.length;j++){
        if(array[i]===array[j]){
            count++
            maxcount=count
        }
    }
    if(maxcount>count){
        mostrepeated=array[i]
    }
    count=0
}
console.log(mostrepeated)
let Arr=[0,4,1,6,2,5]

let Min=Arr[0]
let max=Arr[0]
for(let i=1;i<Arr.length;i++){
    if(Arr[i]<min){
        min=Arr[i]
    }
    if(Arr[i]>max){
        max=Arr[i]
    }
}
console.log(Min)
console.log(max)
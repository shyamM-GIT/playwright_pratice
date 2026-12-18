let map=new Map();
map.set('shyam',25)
map.set('harish',26)
map.set('Nagesh',22)
map.set('pavan',22)
map.set('teja',24)
map.set('Aravind',24)

let keys=Array.from(map.keys())
let vals=Array.from(map.values())

let min=vals[0]

for(let i=1;i<vals.length;i++){
    if(vals[i]<min){
        min=vals[i]
    }
}

console.log(min)

for(let j=0;j<vals.length;j++){
    if(vals[j]===min){
        console.log(keys[j])
    }
}
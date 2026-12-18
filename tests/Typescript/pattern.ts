
let n=4
let rep=0
let num=1
for(let i=0;i<=n;i++){
    let row=""
    for(let j=0;j<=rep;j++){
        row += String(num++ + ' ')

    }
    console.log(row)
    rep++
}
function fibs(num){
let arr=[0,1];

let con_1= 0;
let con_2= 1;

for(let i = 0; i < num - 2; i++){
    arr.push(arr[con_1] + arr[con_2])
    con_1++;
    con_2++;
}
return arr;
}

function fibsRec(n){
    if(n <= 0) return [];
    if(n === 1) return [0];
    if(n === 2) return [0,1];

    let seq = fibsRec(n - 1);
    seq.push(seq[seq.length - 1] + seq[seq.length - 2])

    return seq;
}


function mergeSort(arr){
return arr.sort((a,b) => a-b);   
}

console.log('fibs');
console.log(fibs(5));

console.log('fibsRec');
console.log(fibsRec(5));

console.log('mergeSort');
console.log(mergeSort([3,2,1,13,8,5,0,1]));
console.log(mergeSort([105,79,100,110]));

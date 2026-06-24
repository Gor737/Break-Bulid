const hdd = new Int32Array(1_073_741_824);

for(let i = 0; i < hdd.length; ++i){
    hdd[i] = Math.floor(Math.random() * 90 + 10);
}

const ram = new Int32Array(52_428_800);

let min = +Infinity;
let max = -Infinity;
for(let i = 0; i < hdd.length; ++i){
    if(hdd[i] < min) min = hdd[i];
    if(hdd[i] > max) max = hdd[i];
}

const range = new Array(max - min + 1).fill(0);

for(let i = 0; i < hdd.length; ++i){
    ++range[hdd[i] - min];
}
console.log(range);

//In range array we already have element counts and can use that for limited memory;  -->  i(range index) + min = element,    range[i] = element_count
const hdd = new Int32Array(1_073_741_824);    //----> HDD Memory
const chunks = [];                            //----> HDD Memory

for(let i = 0; i < hdd.length; ++i){
    hdd[i] = Math.floor(Math.random() * 100);
}

let ram = new Int32Array(52_428_800);         //----> RAM Memory


const quick = (arr, low, high) =>{
    const pivot = arr[low];
    let i = high + 1;
    for(let j = high; j > low; --j){
        if(pivot < arr[j]){
            --i;
            [arr[i], arr[j]] = [arr[j], arr[i]]
        }
    }
    [arr[i - 1], arr[low]] = [arr[low], arr[i - 1]];
    return i - 1;
};

const quickSort = (arr, low = 0, high = arr.length - 1) => {
    if(low < high){
        const pivot = quick(arr, low, high);
        quickSort(arr, pivot + 1, high);
        quickSort(arr, low, pivot - 1);
    }
}



let start = 0;
while(start < hdd.length){
    ram = new Int32Array(52_428_800);
    for(let i = 0; i < ram.length && start < hdd.length; ++i){
        ram[i] = hdd[start++];
    }
    quickSort(ram);
    chunks.push(ram);
}

const merge = (chunks) => {
    const res = new Int32Array(hdd.length);
    let ptr = 0;
    const pointers = new Int32Array(chunks.length).fill(0);
    while(true){
        let min = +Infinity;
        let idx = null;
        let active = false;
        for(let i = 0; i < pointers.length; ++i){
            if(pointers[i] >= chunks[i].length) continue;
            if(min > chunks[i][pointers[i]]){
                min = chunks[i][pointers[i]];
                idx = i;
                active = true;
            }
        }
        
        if(!active) break;
        res[ptr++] = (min);
        ++pointers[idx];
    }
    return res;
}

merge(chunks);
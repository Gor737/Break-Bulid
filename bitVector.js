class bitVector {
    #vectorSize = 64;
    #vector;
    #count = 0;
    #capacity;
    constructor(capacity = 64){
        this.#capacity = capacity;
        this.#init(this.#capacity);
    }
    set(idx){
        ++this.#count;
        const row = Math.floor(idx / this.#vectorSize);
        const column = idx % this.#vectorSize;
        this.#vector[row][column] = 1;
    }
    reset(idx){
        --this.#count;
        const row = Math.floor(idx / this.#vectorSize);
        const column = idx % this.#vectorSize;
        this.#vector[row][column] = 0;
    }
    binaryToInteger(){
        let count = this.#count;
        let int = 0;
        for(let i = 0; count; ++i){
            const row = Math.floor(i / this.#vectorSize);
            const column = i % this.#vectorSize;
            if(this.#vector[row][column]) --count;
            int += this.#vector[row][column] * (2 ** i);
        }
        return int;
    }
    print(){
        console.log(this.#vector);
    }

    countOfOne(){
        return this.#count;
    }
    #init(capacity){
        this.#vector = new Array(Math.ceil(this.#capacity / this.#vectorSize));
        for(let i = 0; i < this.#vector.length; ++i){
            this.#vector[i] = new Int8Array(this.#vectorSize);
        }
    }
}

b = new bitVector(128);
b.set(0);
b.set(2);
b.reset(0)

b.print()
console.log(b.countOfOne());

console.log(b.binaryToInteger());
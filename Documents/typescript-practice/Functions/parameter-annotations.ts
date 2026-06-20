// Regular function
function addOne(num:number) {
    return num + 1
};

const res = addOne(3);

console.log(res);

function string(string:string) {
    console.log(string);
}

const word = string('Hello');

//Arrow function
const double = (x: number, y: number) => x * y
const result = double(2, 10);
console.log(result);
function numReverse(num) {
    return num.toString().split("").reverse().join('') * Math.sign(num)
}

console.log(numReverse(12345));
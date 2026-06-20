function twoSum(array, target) {
    //Loop over the array
    for (let i = 0; i < array.length; i++) {
        //Create a second loop to compare each number in the array
        for (let j = i + 1; j < array.length; j++) {
            //check to see if the number at the index add up to the target number
            if (array[i] + array[j] === target) {
                // If so return the indexes of the two numbers
                return [i, j]
            }
        }
    }
}

console.log(twoSum([1,7, 8, 12, 24], 9));
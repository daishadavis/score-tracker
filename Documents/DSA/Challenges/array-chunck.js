function chunckArray(arr, size){
    //Initialize a new array
    const results = []
    //Loop through the array 
    for (let i = 0; i < arr.length; i += size) {
        //Slice a portion of the array from the current index and push it the the new array
        results.push(arr.slice(i, i + size));
    }

    //Return the new array 
    return results;
}

console.log(chunckArray([1,2,3,4,5,6,7,8], 3));
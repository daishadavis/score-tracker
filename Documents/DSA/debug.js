function collectShells(shells, commands) {
    // Write code here

    //If both shells and command arrays are empty return NaN
    if (shells.length === 0 & commands.length === 0) {
        return NaN;
    }

    //Loop through the commands array
    for (let i = 0; i < commands.length; i++) {
        //Check if a number is positive if is add to to the shells array
        if (commands[i] > 0) {
            shells.push(commands[i]);
        //If a number is negative and comapre its absoulte value to the last element in the array
        } else if (commands[i] < 0 & Math.abs(commands[i]) === shells[shells.length - 1]) {
            shells.pop();
            continue;
        }
    }
    //Return the shells array
    return shells;
}


collectShells([1, 2], [3, -1, 4, -2]);
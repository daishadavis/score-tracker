class MyArray{
    constructor(){
        this.length = 0;
        this.data = {};
    }

    push(item) {
        // Store item at the current length position 
        this.data[this.length] = item;
        
        this.length++

        return this.length;
    }

    get(index) {
        this.data[index];
    }

    pop() {
        const lastItem = this.data[this.length - 1];

        delete this.data[this.length - 1];

        this.length--

        return lastItem;
    }

    shift() {
        //First the first item in the array
        const firstElement = this.data[0]

        //Loop through the array start at the first index 
        for (let i = 0; i < this.length; i++) {
             //Shift all the items to the left
             this.data[i] = this.data[1 + i]
        }

        // Delete the last item in the array(duplicate)
        delete this.data[this.length - 1];

        //Decrement the length
        this.length--

        //Return the first item
        return firstElement;
    }

    delete(index) {
        //Store the item at the given index inside a variable
        const item = this.data[index];

        //Loop over the array starting at the given index
        for (let i = index; i < this.length; i++) {
            this.data[i] = this.data[1 + i];
        }

        // Delete the duplicate item at the last index
        delete this.data[this.length - 1];

        //Decrement the length
        this.length--

        // Return the deleted item
        return item;
    }
}

const newArray = new MyArray();

newArray.push(1);
newArray.push(2);
newArray.push(3);
newArray.push(4)

newArray.shift();

console.log(newArray);
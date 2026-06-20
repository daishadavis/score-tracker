class MyArray {
    constructor() {
        this.length = 0
        this.data = {};
    }
    
    push(item) {
        // Adding an item to our custom array 
        this.data[this.length] = item;
         //Increment this.length to one 
         this.length++
        //Return this.length to see the new length of the array
         return this.length;
    }

    get(index) {
        // Getting the index of a specific item
        return this.data[index];
    }

    pop() {
        // store the last item inside a variable
        const lastItem = this.data[this.length - 1];

        // Delete the last item
        delete this.data[this.length - 1];

        //decrement the length of the array
        this.length--

        // Return the last item
        return lastItem;
    }

    shift() {
        const firstElement = this.data[0];

        //re-indexing 
        for (let i = 0; i < this.length; i++) {
            this.data[i] = this.data[1 + i]
        }

        delete this.data[this.length - 1];

        this.length--

        return firstElement;
    }

    delete(index) {
        const item = this.data[index]

        for (let i = index; i < this.length - 1; i++) {
            this.data[i] = this.data[1 + i]
        }

        delete this.data[this.length - 1]

        this.length--

        return item
    }

}

const myNewArray = new MyArray()

myNewArray.push('apple');
myNewArray.push('orange');
myNewArray.push('mango')




myNewArray.delete(0)


console.log(myNewArray);
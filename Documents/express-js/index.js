import express from 'express';

// const app = express();
// // dont worry about this code for now
// app.get('/', (req, res) => {
//     res.send("Welcome to Express.js");
// })

// app.listen(8000, () => console.log("Server's up Dude!"))

// Steps
// Create folder
//npm init -y
// Create instance of express
//Provide port :8000
// Basic Route /

// Basic Routing
//  const app = express(); 

//  //Basic route
//  app.get('/', (req, res) => {
//     res.send("<h1>WELCOME TO HOME </h1>");
//  });

//  app.get('/about', (req, res) => {
//     res.send("<h1> ABOUT </h1>")
//  });

//  app.get('/contact', (req, res) => {
//     res.send("<h1> CONTACT PAGE </h1>")
//  });

//  app.listen(8000, () => console.log("Server up Dude!"));


//HTTP Methods
// Get => Retrieve Data
// POST => Create/Insert Data
//PUT => Completely Update Data
// PATCH => Partially Update Data
// DELETE => Delete data
//All => Any HTTP Request Method


// Advance Routing


//String Pattern Path
// const app = express();

// app.get('/ab?cd', (req, res) => {
//     res.send("If the user hit (acd) or (abcd) then this will run");
// })

// app.listen(8000, () => console.log("Server is Up!"));

// Regex
// const app = express();

// app.get('/x/', (req, res) => {
//     res.send("If the path includes the letter (x) it will work");
// })

// app.listen(8000, () => console.log("The Server is Alive!"))

//Nested Routes
// const app = express();

// app.get('/products/iphone', (req, res) => {
//     res.send("This code will only run if you provide /product/iphone");
// })

// app.listen(8000, () => console.log("The Server is Alive!"))


// Jump to the next callback function
// const app = express();

// app.get(
//     '/double-cb', 
//     (req, res, next) => {
//         console.log("First Callback");
//         next();
//     },
//     (req, res) => {
//         res.send("Second Callback");
//     }
// );

// app.listen(8000, () => console.log("The Server is Alive!"))

// Array 
const app = express();

const cb1 = (req, res, next) => {
    console.log("First Callback");
    next();
}

const cb2 = (req, res, next) => {
    console.log("Second Callback");
    next();
}

const cb3 = (req, res) => {
    console.log("Third Callback");
    res.send("Array of Callbacks");
}

// app.get("/array-cb", [cb1, cb2, cb3]);

app.get('/crazyness', [cb1, cb2], (req, res, next) => {
    console.log("third callback")
    next();
}, (req, res, next) => {
    console.log('Fouth Callback');
    res.send('Crazyness');
}
)

// app.listen(8000, () => console.log("The Server is Alive!"))
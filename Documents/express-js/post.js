import express from "express";
import students from './routes/students.js';

const app = express();

 // Messy Code
// app.get("/students", (req, res) => {
//     res.send('All Students');
// })

// app.post("/students", (req, res) => {
//     res.send('Add new student');
// })


// app.put("/students", (req, res) => {
//     res.send('Update Student');
// })

// app.delete("/students", (req, res) => {
//     res.send("Delete Student");
// })

// Refactor
// app.route('/student')
// .get((req, res) => res.send("All Students"))
// .post((req, res) => res.send("Add new Student"))
// .put((req, res) => res.send("Update Student"))
// .delete((req, res) => res.send("Delete Student"))



    //Routes
// 1. Create routes folder and put your routes in a seperate file
// 2. Create instance of express.Router()
// 3. instead of app.method change that to "router.method"
// 4. Export router
// 5. Import router
// 6. use the (app.use) built in middleware & provide yor routes 

// app.use('/students', students);
// app.use('/teachers', teachers);


//Route Params
// ecom/products/iphone/:iphonID

// app.get('/product/:category/:id', (req, res) => {
//     const {category, id} = req.params;
//     res.send(`Product Category (${category}) & Product ID (${id})`);
// })



// app.param("id", (req, res, next, id) => {
//     console.log(`id: ${id}`)
//     next();
// })

// app.get('/user/:id', (req, res) => {
//     console.log("This is User ID Path");
//     res.send("Response OK");
// })


// Controllers
app.use('/students', students);

app.listen(8000, () => console.log('Server Ready Boss!'))




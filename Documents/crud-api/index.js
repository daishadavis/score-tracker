const express = require('express');
const mongoose = require('mongoose');
const productRoutes = require('./routes/api.js');
const Product = require('./models/product-model.js');
const app = express();

app.use(express.json());

const port = 3000;

app.use('/api/products', productRoutes);



mongoose.connect("mongodb+srv://daishadavis84:yPTlAryn8nIyKLX7@backenddb.sjcy2.mongodb.net/Node-API?retryWrites=true&w=majority&appName=BackendDB")
.then(() => {
    // Connect to the Database first
    console.log("Connected to Database!");
    // Then connect to the server
    app.listen(port, () => console.log(`Listening on port ${port}!`));
})
.catch(() => {
    console.log("Connection Failed!");
})
const express = require('express')
const mongoose = require('mongoose');
const Product = require('./models/product.model');
const productRoutes = require("./routes/product.route.js");
const app = express();


//middleware
app.use(express.json());
app.use(express.urlencoded({extended:false}));


// routes
app.use("/api/products",productRoutes);




app.get('/', (req, res) => {
    res.send("hello from node api");
});




mongoose.connect("mongodb://rica:odracir12@ac-oysmhxd-shard-00-00.16t7qim.mongodb.net:27017,ac-oysmhxd-shard-00-01.16t7qim.mongodb.net:27017,ac-oysmhxd-shard-00-02.16t7qim.mongodb.net:27017/?ssl=true&replicaSet=atlas-7jr8wn-shard-0&authSource=admin&appName=BackendDBTutorial")
    .then(() => {
        console.log("Connected to database");
        app.listen(3000, () => {
            console.log('this server is running');
        });

    })
    .catch((error) => {
        console.log("Connection failed");
        console.log(error);

    });


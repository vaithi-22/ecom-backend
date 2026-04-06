const express = require('express');
const cors = require('cors');
require('dotenv').config();

//import 
const pool = require('./database');
const productsRoute = require('./routes/products');
const usersRoute = require('./routes/users');
const cartRoute = require('./routes/cart');
const checkoutRoute = require('./routes/checkout');


const app = express();



// Middleware
app.use(express.json());
app.use(cors());

//api and routes 
app.use('/api/products', productsRoute);
app.use('/api/users', usersRoute);
app.use('/api/cart', cartRoute)
app.use('/api/checkout', checkoutRoute)

//basic Routes
app.get('/', (req, res) => {
  res.json({ message: "Welcome to the API" });
});



// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
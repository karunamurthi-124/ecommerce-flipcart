const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');
const connectDatabase = require('./data/config/connectDatabase');
dotenv.config({
    path: path.join(__dirname, 'data', 'config', 'config.env')
});


const products = require('./routes/product');
const orders = require('./routes/order');
const auth = require('./routes/auth');
const registerRoutes = require('./routes/register');
const loginDataRoutes = require('./routes/loginData');


connectDatabase();

app.use(cors());
app.use(express.json())
app.use('/api/v1/', products);

app.use('/api/v1/', orders);
app.use('/api/v1/', auth);
app.use('/api/v1/', registerRoutes);
app.use('/api/v1/', loginDataRoutes);

app.listen(process.env.PORT, () => {

    console.log(`Server listening to the port ${process.env.PORT} in ${process.env.NODE_ENV}`);
})
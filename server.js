const express = require('express');
require('dotenv').config();
const cors = require('cors');
const app = express();
const port = 5000;
const authRoutes = require('./routes/authRoutes');
const logRoutes = require('./routes/logRoutes');

const connectToDb = require('./config/db')

app.use(cors());
app.use(express.json());

connectToDb();

app.use('/user', authRoutes);
app.use('/log', logRoutes);


app.listen(port, (req,res)=> {
    console.log('Server running')
})
const express = require("express");
const router = require('./routes/index.js');
const cors = require('cors');
const cookieParser = require('cookie-parser')


const app = express();

app.use(express.json());
app.use(cors({
  origin: 'http://localhost:5173', // your frontend URL
  credentials: true,               // allow sending cookies
}));

app.use(cookieParser());
app.use('/api/v1',router);

app.listen(3000,()=>(
    console.log('listinning to port 3000')
));

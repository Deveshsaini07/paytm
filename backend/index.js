const express = require("express");
const router = require('./routes/index.js');
const cors = require('cors');


const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/v1',router);

app.listen(3000,()=>(
    console.log('listinning to port 3000')
));

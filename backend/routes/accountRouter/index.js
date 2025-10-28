const express = require('express');
const router = express.Router();
const auth = require('../../middleware/auth.js')

const {Balance} = require('./balance.js'); 
const { Transfer } = require('./transfer.js');

router.get('/balance',auth,Balance);
router.post('/transfer/:id',auth,Transfer);

module.exports = router;
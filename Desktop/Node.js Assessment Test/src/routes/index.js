const express = require('express');
const userRoutes = require('./userRoutes');

const router = express.Router();

router.use('/users', userRoutes);

userRoutes.get('/', (req, res) => {
  res.send('Welcome to the User API!');
});

module.exports = router;

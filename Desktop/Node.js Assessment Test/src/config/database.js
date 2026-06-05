const mongoose = require('mongoose');
const { mongodbUri } = require('./env');

async function connectDatabase() {
  if (!mongodbUri) {
    throw new Error('MONGODB_URI is required');
  }

  await mongoose.connect(mongodbUri);
  console.log('MongoDB connected successfully');
}

module.exports = connectDatabase;

const port = Number(process.env.PORT) || 3001;
const nodeEnv = process.env.NODE_ENV || 'development';
const jwtSecret = process.env.JWT_SECRET || 'change_this_secret';
const mongodbUri = process.env.MONGODB_URI || '';

module.exports = {
  port,
  nodeEnv,
  jwtSecret,
  mongodbUri
};

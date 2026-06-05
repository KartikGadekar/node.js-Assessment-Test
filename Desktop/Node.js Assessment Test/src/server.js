require('dotenv').config();

const app = require('./app');
const { port } = require('./config/env');
const connectDatabase = require('./config/database');

async function startServer() {
  try {
    await connectDatabase();

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  } catch (error) {
    console.error(`Server startup failed: ${error.message}`);
    process.exit(1);
  }
}

startServer();

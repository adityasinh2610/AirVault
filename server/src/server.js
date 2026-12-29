const env = require('./config/env');
const connectDB = require('./config/db');
const app = require('./app');

async function startServer() {
  if (!env.jwtSecret) {
    console.error('FATAL: JWT_SECRET is not set in environment variables.');
    process.exit(1);
  }

  try {
    await connectDB();
  } catch (error) {
    console.error('Could not connect to MongoDB. Server startup aborted.');
    process.exit(1);
  }

  app.listen(env.port, () => {
    console.log(`AirVault API server running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
}

startServer();

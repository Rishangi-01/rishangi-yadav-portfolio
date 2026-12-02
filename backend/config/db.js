const mongoose = require('mongoose');

// Cached across warm serverless invocations (Vercel) so we don't reconnect on every request.
let connectionPromise = null;
let mongoMemoryServer;

const isServerless = Boolean(process.env.VERCEL);

const startMemoryServer = async () => {
  // Required lazily: mongodb-memory-server is a dev-only fallback and must never load on Vercel.
  const { MongoMemoryServer } = require('mongodb-memory-server');
  mongoMemoryServer = await MongoMemoryServer.create();
  const mongoUri = mongoMemoryServer.getUri();
  process.env.MONGO_URI = mongoUri;
  return mongoUri;
};

const connectOnce = async () => {
  let mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    if (isServerless || process.env.NODE_ENV === 'production') {
      throw new Error('MONGO_URI is not set');
    }
    mongoUri = await startMemoryServer();
    console.log('Using in-memory MongoDB for development');
  }

  try {
    const conn = await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 5001 });
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    if (isServerless || process.env.NODE_ENV === 'production' || mongoMemoryServer) {
      throw error;
    }
    console.error(`MongoDB connection failed: ${error.message}`);
    const fallbackUri = await startMemoryServer();
    const conn = await mongoose.connect(fallbackUri, { serverSelectionTimeoutMS: 5001 });
    console.log(`MongoDB connected via fallback memory server: ${conn.connection.host}`);
  }
};

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) return;

  if (!connectionPromise) {
    connectionPromise = connectOnce().catch((error) => {
      connectionPromise = null; // allow a retry on the next request
      throw error;
    });
  }

  return connectionPromise;
};

module.exports = connectDB;

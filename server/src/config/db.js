import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables from .env
dotenv.config();

/**
 * Connect to MongoDB using the connection string in process.env.MONGO_URI.
 * Logs a success message on connection and throws on failure.
 */
export async function connectDB() {
  const mongoUri = process.env.MONGO_URI || 'mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/<databaseName>?retryWrites=true&w=majority';
  const mongoDbName = process.env.MONGO_DB; // optional: overrides db name

  try {
    // Basic validation to help diagnose common mistakes
    if (!process.env.MONGO_URI) {
      console.error('MONGO_URI is not set in server/.env');
      throw new Error('Missing MONGO_URI');
    }
    if (mongoUri.includes('<') || mongoUri.includes('>') || mongoUri.includes('xxxxx')) {
      console.error('Your MONGO_URI still contains placeholders. Replace <username>, <password>, xxxxx, <databaseName> with real values.');
      throw new Error('MONGO_URI has placeholders');
    }
    if (!mongoUri.startsWith('mongodb+srv://') && !mongoUri.startsWith('mongodb://')) {
      console.error('MONGO_URI must start with mongodb+srv:// (Atlas) or mongodb:// (local)');
      throw new Error('Invalid MONGO_URI scheme');
    }

    await mongoose.connect(mongoUri, mongoDbName ? { dbName: mongoDbName } : undefined);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
}



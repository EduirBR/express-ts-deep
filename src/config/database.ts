// src/config/database.ts
import mongoose from 'mongoose';
import { config } from './index';

/**
 * Database
 *
 * Singleton wrapper around a Mongoose connection. This class ensures only one
 * connection to MongoDB is established for the application lifecycle and
 * provides convenient connect/disconnect methods.
 */
class Database {
    /** Singleton instance */
    private static instance: Database;

    /** Tracks whether mongoose has an active connection */
    private isConnected = false;

    private constructor() { }

    /**
     * Returns the singleton instance of the Database.
     */
    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }
        return Database.instance;
    }

    /**
     * Establishes a connection to MongoDB using `config.mongoUri`.
     * If already connected, this is a no-op.
     *
     * @returns Promise<void>
     */
    public async connect(): Promise<void> {
        if (this.isConnected) {
            console.log('✅ MongoDB is already connected');
            return;
        }

        try {
            await mongoose.connect(config.mongoUri);
            this.isConnected = true;
            console.log('✅ MongoDB connected successfully');

            // Connection event listeners for logging and state handling
            mongoose.connection.on('error', (error) => {
                console.error('❌ MongoDB connection error:', error);
            });

            mongoose.connection.on('disconnected', () => {
                console.log('⚠️ MongoDB disconnected');
                this.isConnected = false;
            });

            // Gracefully close the connection on app termination (SIGINT)
            process.on('SIGINT', async () => {
                await mongoose.connection.close();
                console.log('👋 MongoDB disconnected due to app termination');
                process.exit(0);
            });

        } catch (error) {
            console.error('❌ Error connecting to MongoDB:', error);
            process.exit(1);
        }
    }

    /**
     * Disconnects from MongoDB if connected.
     *
     * @returns Promise<void>
     */
    public async disconnect(): Promise<void> {
        if (this.isConnected) {
            await mongoose.disconnect();
            this.isConnected = false;
            console.log('✅ MongoDB disconnected');
        }
    }
}

export const database = Database.getInstance();
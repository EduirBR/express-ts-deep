import dotenv from 'dotenv';
dotenv.config();// init env variables

export const config = {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || 'development',


    // MongoDB
    mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/express_ts',

    // JWT
    jwtSecret: process.env.JWT_SECRET || 'tu_super_secreto_jwt_aqui_cambiar_en_produccion',
    jwtExpire: process.env.JWT_EXPIRE || '7d',

    // CORS
    corsOrigin: process.env.CORS_ORIGIN?.split(',') || '*',


    // Rate Limiting
    rateLimitWindowMs: 15 * 60 * 1000, // 15 minutes
    rateLimitMax: 100, // limit each IP to 100 requests per windowMs
};
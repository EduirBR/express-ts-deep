// src/middlewares/errorHandler.ts
import { Request, Response, NextFunction } from 'express';

export class AppError extends Error {
    constructor(
        public message: string,
        public statusCode: number = 500
    ) {
        super(message);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
}

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(`[${new Date().toISOString()}] Error:`, {
        message: err.message,
        stack: err.stack,
        path: req.path,
        method: req.method
    });

    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            message: err.message,
            status: 'error',
            ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
        });
    }

    // Error inesperado
    res.status(500).json({
        message: 'Internal Server Error',
        status: 'error',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};
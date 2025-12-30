import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import helmet from 'helmet';
import morgan from 'morgan';
import response200, { response404 } from './utils/responses';


dotenv.config();// init env variables

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Basic middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));

// Basic route
app.get('/', (req: Request, res: Response) => {
    response200(res, 'Hello, World!');
});

// Health check route
app.get('/health', (req: Request, res: Response) => {
    let data = {
        status: 'OK',
        timeStamp: new Date().toISOString(),
        uptime: process.uptime(),
    }
    response200(res, 'OK', data
    );
});

// Route not found handler
app.use((req: Request, res: Response) => {
    let data = { path: req.path };
    response404(res, 'Route not found', data);
});


// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({
        message: 'Internal Server Error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});



// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

export default app;
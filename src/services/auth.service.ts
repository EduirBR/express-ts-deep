// src/services/auth.service.ts
import jwt, { SignOptions } from 'jsonwebtoken';
import { config } from '../config';
import { IUser } from '../models/User';

export interface TokenPayload {
    userId: string;
    email: string;
    role: string;
}

export class AuthService {
    // Generar token JWT
    static generateToken(user: IUser): string {
        const payload: TokenPayload = {
            userId: user._id.toString(),
            email: user.email,
            role: user.role
        };

        const secret = config.jwtSecret;
        if (!secret) {
            throw new Error('JWT_SECRET no está configurado');
        }

        const options: SignOptions = {
            expiresIn: (config.jwtExpire ?? '7d') as SignOptions['expiresIn']
        };

        return jwt.sign(payload, secret, options);
    }

    // Verificar token JWT
    static verifyToken(token: string): TokenPayload {
        try {
            return jwt.verify(token, config.jwtSecret) as TokenPayload;
        } catch (error) {
            throw new Error('Token inválido o expirado');
        }
    }

    // Generar token de refresco (opcional)
    static generateRefreshToken(user: IUser): string {
        const payload: TokenPayload = {
            userId: user._id.toString(),
            email: user.email,
            role: user.role
        };

        const secret = config.jwtSecret;
        if (!secret) {
            throw new Error('JWT_SECRET no está configurado');
        }

        const options: SignOptions = {
            expiresIn: '30d'
        };

        return jwt.sign(payload, secret, options);
    }
}
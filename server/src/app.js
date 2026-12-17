import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import env from './config/env.js';
import {errorHandler, notFoundHandler} from './middleware/error.js';
import authRoutes from './routes/auth.js';
import publicRoutes from './routes/public.js';
import millRoutes from './routes/mill.js';
import agentRoutes from './routes/agent.js'
import farmerRoutes from './routes/farmer.js'

export function createApp(){
    const app = express();

    app.use(helmet({crossOriginResourcePolicy: {policy: 'cross-origin'}}));
    app.use(cors({origin :env.clientOrigin}));
    app.use(express.json({limit : '1mb'}));
    if(env.nodeEnv !== 'test') app.use(morgan('dev'));
    app.get('/api/health', (_req, res)=> res.json({ok: true}));

    app.use('/api/auth', authRoutes);
    app.use('/api', publicRoutes)
    app.use('/api/mill', millRoutes)
    app.use('/api/agent', agentRoutes)
    app.use('/api/farmer', farmerRoutes);

    app.use(notFoundHandler)
    app.use(errorHandler)
    return app;
    
}
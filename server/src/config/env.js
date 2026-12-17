import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv'

const serverDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const candidates = [path.join(serverDir, '.env'), path.join(serverDir, '..', '.env')];
const envFile = candidates.find((f)=> fs.existsSync(f));
if(envFile){
    dotenv.config({path: envFile, quiet:true});
    console.log(`[env] loaded settings from ${envFile}`);
} else{
    const misnamed = ['.env.txt', 'env', 'env.txt', '.env.example.txt'].flatMap((n)=> [path.join(serverDir, n), path.join(serverDir, '..', n)]).filter((f)=>fs.existsSync(f));
    console.warn(`[env] no .env file found, backend is expecteing ${candidates[0]}`);
    if(misnamed.length) console.warn(`[env] found ${misnamed.join(', ')}: rename it to exactly ".env" (no.txt)`);
}

const nodeEnv = process.env.NODE_ENV || 'development';
if(!process.env.JWT_SECRET){
    if(nodeEnv === 'production'){
        console.error("missing required env var JWT_SECCRET")
        process.exit(1);
    }
    console.warn('JWT Secret not set, insecure development')
}

export const env ={
    port: Number(process.env.PORT) || 5000,
    nodeEnv,
    mongoUri: process.env.MONGODB_URI || '',
    mongoDb: process.env.MONGODB_DB || 'localhost:27017',
    jwtSecret : process.env.JWT_SECRET || 'dev-only-secret',
    jwtExpiresIn : process.env.JWT_EXPIRES_IN || '7d',
    clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
    otpMock : process.env.OTP_MOCK !== 'false',
    smsMock : process.env.SMS_MOCK !== 'false',
    emailMock: process.env.EMAIL_MOCK !== 'false',

}

export const demoMode = env.otpMock;
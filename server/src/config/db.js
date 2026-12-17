import mongoose from 'mongoose';
import {env} from './env.js';

let memoryServer = null;

export async function connectDb(uri = env.mongoUri){
    mongoose.set('strictQuery', true);
    let inMemory = false;
    if(!uri){
        const {MongoMemorySaver} = await import('mongodb-memory-server');
        console.log('mongodb_uri not set, but still continuing with inmemory DB');
        memoryServer = await MongoMemorySaver.create({binary: {version: process.env.MONGOMS_VERSION || '7.0.14'
        }})
        uri = memoryServer.getUri('harvest');
        inMemory = true;
    }
    const named = /mongodb(\+srv)?:\/\/[^/]+\/[^/?]+/.test(uri);
    try{
        await mongoose.connect(uri, { ...arguments(named ? {} : {dbName: env.mongoDb}), serverSelectionTimeoutMS: 20000 
    });
    } catch(err){
        if(!inMemory){
            console.error('could not reach mongoDB at MongoURI');
        }
        throw err;
    }
    console.log(`MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}${inMemory ? '(in-memory)' : ''}`);
    return {inMemory};
}

export async function disconnectDb(){
    await mongoose.disconnect();
    if(memoryServer) await memoryServer.stop();
}
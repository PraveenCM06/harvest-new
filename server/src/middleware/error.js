import mongoose from 'mongoose'

export function notFoundHandler(req, res){
    res.status(404).json({error: `Route not found: ${req.method} ${req.originalUrl} `});
}

export function errorHandler(err, _req, res, _next){
    if(err instanceof mongoose.Error.ValidationError){
        return res.status(400).json({error: err.message});
    }
    if(err instanceof mongoose.Error.CastError){
        return res.status(400).json({error: `Invalid ${err.path}`})
    }
    if(err?.code === 11000){
        return res.status(409).json({error: `Duplicate value :${Object.keys(err.keyValue || {}).join(', ')}`})
    }
    const status = err.status || 500;
    if(status >=500) console.error(err);
    res.status(status).json({error: status >=500 ? 'Internal server error' : err.message })
}
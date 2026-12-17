import multer from 'multer';
import {badRequest} from '../utils/httpError.js';

export const uploadPhoto = multer({
    storage:multer.memoryStorage(),
    limits:{fileSize: 8*1024*1024},
    fileFilter:(_req, file, cb) =>{
        if(!file.mimetype.startsWith('image/')) return cb(badRequest('Photo must be an image'));
        cb(null, true);
    },
}).single('photo')
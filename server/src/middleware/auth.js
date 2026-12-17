import {User} from '../model/index.js'
import {verifyToken} from './services/token.js'
import {forbidden, unauthorized} from '../utils/httpError.js'

export async function requireAuth(req, _res, next){
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;

    if(!token) throw unauthorized()

    let payload;
    try{
        payload = verifyToken(token);
    } catch {
        throw unauthorized('Invalid or expired token');
    }

    const user = await User.findById(payload.sub);
    if(!user || !user.active) throw unauthorized('Account not found or disabled');

    if(user.mustResetPassword && !req.originalUrl.startsWith('/api/auth/')){
        throw forbidden('Password reset required')
    }

    req.user = user;
    next();
}

export const requireROle = (...roles) =>(req, _res, next)=>{
    if(!req.user || !roles.includes(req.user.role)) throw forbidden();
    next();
}
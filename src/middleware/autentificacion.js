import jsonwebtoken from 'jsonwebtoken';
import 'dotenv/config';

export function generateToken(user){
    return jsonwebtoken.sign( {
            id: user._id,
            email: user.email,
            rol: user.rol
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1h"
        });
}

export function verifyToken(req,res, next){
    try{
        const token= req.header('Authorization')?.replace('Bearer ','');
        if(!token){
            return res.status(401).json({error: "Token requerido."});
        }
        const dataToken = jsonwebtoken.verify(token, process.env.JWT_SECRET);
        req.emailConnect = dataToken.email;
        req.userId = dataToken.id;
        req.userRol = dataToken.rol;
        next();
    }catch(e){
        // console.log(token);
        res.status(500).json({error: "Token invalido."})
        // console.log(e);
    }
}

export function verifyRoleAdmin( req, res, next){
    console.log(req.userRol);
    if(req.userRol !== "admin"){
        return res.status(403).json({error:"No tiene permiso de realizar esta accion."});
    }
    next();
}

export function verifyRole(roles){
    return function(req,res,next){
        if(!roles.includes(req.userRol)){
            return res.status(403).json({error:"No tiene permiso de realizar esta accion."})
        }
        next();
    }
}
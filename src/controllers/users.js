import usersModel from '../models/users.js';
import bcrypt from 'bcrypt';
// import jsonwebtoken from 'jsonwebtoken';
import { generateToken } from '../middleware/autentificacion.js';


class usersController{
    async register(req, res){
        try{
            // console.log("hola 1")
            const {email, name, password} = req.body;
             if (!email || !name || !password) {
                return res.status(400).json({error: "Todos los campos son obligatorios"});
            }  
            if (password.length < 8) {
                return res.status(400).json({error: "La contraseña debe tener al menos 8 caracteres"});
            }
            const normalizedEmail = email.toLowerCase().trim();
            const userExist = await usersModel.getOne({
                email: normalizedEmail
            });
            if(userExist){
                return res.status(400).json({error: 'El usuario ya existe'});
            }
            const keyEncrypt = await bcrypt.hash(password,10);
            const data= await usersModel.create({
                name,
                email: normalizedEmail,
                password: keyEncrypt
            });
            return res.status(201).json({msg: "Usuario registrado correctamente",
                user: {
                    id: data._id,
                    name: data.name,
                    email: data.email
                }
            });

        }catch(e){
            // console.log("hola 24")
            console.log(e);
            res.status(500).send(e)
        }
    }
    async login(req, res){
        try{
            const {email, password} = req.body;
            const userExist = await usersModel.getOne({email});
            if(!userExist){
                return res.status(401).json({error: "Usuario o contraseña incorrectos"})
            }
            const validKey = await bcrypt.compare(password, userExist.password);
            if(! validKey){
                return res.status(401).json({error: "Usuario o contraseña incorrectos"})
            }
            const token = generateToken(userExist);
            return res.status(200).json({msg: "usuario autentificado", token});

        }catch(e){
            res.status(500).send(e);
            console.log(e);
        }
    }
    async profile(req, res){
        try{
            const data = await usersModel.getOne({_id: req.userId});
            if (!data) {
                return res.status(404).json({error: "Usuario no encontrado"});
            }
            return res.status(200).json({msg: "Usuario registrado correctamente",
                user: {
                    id: data._id,
                    name: data.name,
                    email: data.email
                }
            });
        }catch(e){
            console.log(e);
            res.status(500).send(e);
        }
    }
    
}

export default new usersController();
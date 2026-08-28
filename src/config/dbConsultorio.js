import 'dotenv/config';
import mongoose from 'mongoose';


class dbConsultorio{
    constructor(){
        this.conectarBaseDatos();
    }

    async conectarBaseDatos(){
        const queryString = `mongodb+srv://${process.env.USERNAME_DB}:${process.env.PASSWORD_DB}@${process.env.SERVER_DB}/?appName=adopcion`;
        await mongoose.connect(queryString);
         console.log("Conectado al servidor de base de datos.")
    }
}

export default new dbConsultorio();
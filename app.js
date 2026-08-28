import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import dbConsultorio from './src/config/dbConsultorio.js';
import routesUsers from "./src/routes/users.js";
import routesProfessionals from "./src/routes/professional.js";
import routesAppointments from "./src/routes/appointments.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use('/users', routesUsers);
app.use('/professionals', routesProfessionals);
app.use("/appointments", routesAppointments);


try{
    const PORT= process.env.PORT || 3000
    app.listen(PORT, ()=> console.log('Servidor activo en puerto ' + PORT));
}catch(e){
    console.log(e);
}


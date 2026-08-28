import appointmentModel from "../models/appointments.js";
import professionalModel from "../models/professional.js";


class appointmentsController{
    async create(req,res){
        // console.log("ENTRÓ AL CREATE DE APPOINTMENTS");
        try{
            const {professional, date, time, reason} = req.body;
            if (!professional || !date || !time || !reason) {
                return res.status(400).json({
                    error: "Todos los campos son obligatorios"
                });
            }
            const professionalExist = await professionalModel.getOne({ _id: professional});
            if(!professionalExist){
                return res.status(404).json({error:"El profesional no existe."});
            }
            const appointmentExist = await appointmentModel.getOne({
                professional,
                date,
                time,
                status: {
                    $in: ["pending","confirmed"]
                }
            });
            if(appointmentExist){
                return res.status(400).json({error:"El profesional ya tiene un turno en ese horario."});
            }
            const data = await appointmentModel.create({
                user: req.userId,
                professional,
                date,
                time,
                reason
            });
            return res.status(201).json({msg: "Turno creado correctamente",data});
        }catch(e){
            console.log(e);
            return res.status(500).send(e)
        };
    }
    
    async getOne(req,res){
        try{
            const {id} = req.params;
            const data = await appointmentModel.getOne({_id: id});
            if(!data){
                return res.status(404).json({error:"Turno no encontrado"});
            }
            const isOwner = data.user._id.toString() === req.userId;
            const isProfessional = data.professional.user._id.toString() === req.userId;
            const isAdmin = req.userRol === "admin";
            if (!isOwner &&!isProfessional && !isAdmin) {
            return res.status(403).json({error: "No tiene permiso para ver este turno"});
            }
            return res.status(200).json({data});
        }catch(e){
            return res.status(500).send(e);
        };
    }

    async getMyAppointments(req,res){
        try{
            const data = await appointmentModel.getAll({user: req.userId, status:{ $ne: "cancelled"}});
            return res.status(200).json({data});
        }catch(e){
            return res.status(500).send(e);
        }
    }

    async getAll(req,res){
        try{
            // console.log("ENTRÓ AL GETALL DE APPOINTMENTS");
            const data = await appointmentModel.getAll();
            return res.status(200).json({data});
        }catch(e){
            console.log(e);
            return res.status(500).send(e);
        }
    }
    async cancel(req,res){
        try{
            const {id} = req.params;
            const appointment = await appointmentModel.getOne({_id: id});
             if(!appointment){
                return res.status(404).json({error:"Turno no encontrado."});
            }
            if(appointment.status=="cancelled"){
                return res.status(400).json({error:"El turno ya fue cancelado."});
            }
            if(appointment.status=="completed"){
                return res.status(400).json({error:"No puede cancelarse, el turno fue completado."});
            }
            const isOwner = appointment.user._id.toString() === req.userId;
            const isProfessional = appointment.professional.user._id.toString() === req.userId;
            const isAdmin = req.userRol === "admin";
            if (!isOwner &&!isProfessional && !isAdmin) {
            return res.status(403).json({error: "No tiene permiso para cancelar el turno."});
            }
            const data = await appointmentModel.update({_id:id}, {status: "cancelled"});
            return res.status(200).json({msg:"El turno fue cancelado.", data});
        }catch(e){
            return res.status(500).send(e);
        }
    }
}

export default new appointmentsController();
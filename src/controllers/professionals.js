import professionalModel from "../models/professional.js";

class professionalController{
    async create(req, res){
        try{
            const {user, specialty, licenseNumber} = req.body;
            const professionalExist = await professionalModel.getOne({user});
            if(professionalExist){
                return res.status(400).json({error: "El usuario ya es profesional."});
            };
            const data = await professionalModel.create({user, specialty, licenseNumber});
            return res.status(201).json({msg: "Profesional creado correctamente.", data});

        }catch(e){
            return res.status(500).send(e)
            // console.log(e)
        }
    }

    async update(req, res){
        try{
            const {id} = req.params;
            const{ specialty, licenseNumber}= req.body
            const data = await professionalModel.update({_id: id},{specialty,licenseNumber});
            if(!data){
                return res.status(404).json({error:"Profesional no encontrado."});
            }
            return res.status(200).json({msg:"Profesional actualizado correctamente.",data});
        }catch(e){
            return res.status(500).send(e);
        }
    }
    async getAll(req, res){
        try{
            const data = await professionalModel.getAll();
            return res.status(200).json({data});
        }catch(e){
            console.log(e);
            return res.status(500).send(e);
        }
    }
    async getOne(req, res){
        try{
            const {id} = req.params;
            const data = await professionalModel.getOne({_id:id});
            if(!data){
                return res.status(404).json({error:"Profesioanl no encontrado."});
            }
             return res.status(200).json({data});
        }catch(e){
            return res.status(500).send(e);
            console.log(e)
        }
    }
    async delete(req,res){
        try{
            const {id}= req.params;
            const data = await professionalModel.delete({_id:id});

            if(!data){
                return res.status(404).json({error:"Profesional no encontrado."});
            }
            return res.status(200).json({msg:"Profesional eliminado correctamente."});
        }catch(e){
            return res.status(500).send(e);
        }
    }

}

export default new professionalController();
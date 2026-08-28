import Appointment from "../schemas/appointment.js";

class appointmentsModel{
    
    async create(appointment){
        return await Appointment.create(appointment);
    }
    async getOne(filter){
        return await Appointment.findOne(filter).populate("user","name email").populate({ path: "professional", populate: {path:"user", select:"name email"}});
    }
    async getAll(filter = {}){
        return await Appointment.find(filter).populate("user","name email").populate({ path: "professional", populate: {path:"user", select:"name email"}});
    }
    async update(filter, appointment){
        return await Appointment.findOneAndUpdate(filter,appointment,{ returnDocument: "after" });
    }
    // async delete(filter){
    //     return await Appointment.findOneAndDelete(filter);
    // }
}

export default new appointmentsModel();
import mongoose from "mongoose";
import Professional from "../schemas/professional.js";

class professionalModel {
    async create(professional){
        return await Professional.create(professional);
    }
    async getOne(filter){
        return await Professional.findOne(filter);
    }
    async getAll(filter = {}){
        return await Professional.find(filter);
    }
    async update(filter, professional) {
        return await Professional.findOneAndUpdate(filter,professional, { returnDocument: "after" }); 
    }
    async delete(filter){
        return await Professional.findOneAndDelete(filter);
    }
}

export default new professionalModel();
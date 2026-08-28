import mongoose from "mongoose";
import User from '../schemas/users.js'
// import { domainToASCII } from "node:url";
import professional from "../schemas/professional.js";


class usersModel{
    async create(user){
        return await User.create(user);
    }
    async getOne(filter){
        return await User.findOne(filter);
    }
    async getAll(filter = {}){
        return await User.find(filter);
    }
    async update(filter, user){
        return await User.findByOneAndUpdate(filter,datos,{ returnDocument: "after" });
    }
}

export default new usersModel();
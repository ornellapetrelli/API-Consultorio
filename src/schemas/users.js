import mongoose from "mongoose";
import { type } from "node:os";

const userSchema = new  mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true
        },
        email:{
            type: String,
            required: true,
            unique: true,
            trim: true
        },
        password:{
            type: String,
            required: true
        },
        rol:{
            type: String,
            enum: ["user", "admin", "professional"],
            default: "user"
        }
    }
)

export default mongoose.model("User", userSchema)
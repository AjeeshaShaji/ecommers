
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:{type:String},
    gender:{type:String},
    email:{type:String},
    role:{type:String},
    pass:{type:String},
    cpass:{type:String}    
})

export default mongoose.model("users",userSchema);



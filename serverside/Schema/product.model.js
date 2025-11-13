import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
    product:{type:String},
    category:{type:String},
    price:{type:String}
})

export default mongoose.model("products",productSchema);
import mongoose from "mongoose";
import dotenv from "dotenv"
dotenv.config();
export const connectToDB = async()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connect to DB Successfully");
    } catch (error) {
        console.log("Error Connecting to DB",error.message)
    }
}

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    author:{
        type:String,
        required:true
    },
    inStock:{
        type:Boolean,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
},{timestamps:true})


export const Book = mongoose.model("Book",bookSchema);


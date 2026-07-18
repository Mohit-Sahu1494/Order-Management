import mongoose from "mongoose";
import config from "./config.js";

async function connectDB(){
    try {
        const res=await mongoose.connect(`${config.DB_URL}/${config.DB_NAME}`)
        if(!res){
            process.exit(1);
        }
        console.log("✅ Database connected Successfull ✅ ")
    } catch (error) {
        console.log("💀 Database connect failed Error 💀 : ",error);
        process.exit(1);
    }
}
export default connectDB;
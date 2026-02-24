import mongoose from "mongoose";
import { DB_NAME } from "../constants.js";

//koi bhi error aa sakta hai isi liya usko handle karna k liya try catch ka use kiya hai 
//hamain fast kaam karana hai isi liya async await ka use kiya hai 

const connectDB=async()=>{
    try{
        const connectionInstance=await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        console.log(`\n MongoDB connected !! DB HOST : ${connectionInstance.connection.host}`);
    }
    catch(error){
        console.log('Error : ',error);
        process.exit(1)//yeh node js sa hota hai isa aur parhna hai
    }
}

export default connectDB
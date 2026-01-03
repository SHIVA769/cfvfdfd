import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect("mongodb+srv://greatstack:MUSKANPROJECT12345@cluster0.i7urfgu.mongodb.net/?appName=Cluster0").then(()=>{
       console.log('DB connected') ;
    })
}

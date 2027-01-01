import mongoose from 'mongoose';



const connectDb = async (url) => {
    await mongoose.connect(url);
    console.log("database connected yo!");


}
export default connectDb;
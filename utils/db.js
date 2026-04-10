import mongoose from 'mongoose';
import 'dotenv/config'

const url = process.env.SECRET_MONGODB_KEY;

const dbConnection = async () =>{
    try {
            mongoose.connect(url);
    } catch (error) {
            console.log(" Error",error);
    }
}

export default dbConnection;
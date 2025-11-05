//database configuration file

import mongoose from "mongoose";
import colors from "colors";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log(`Database Connected`.bgBlue.white);
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
};

export default connectDB;
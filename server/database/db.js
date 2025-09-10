import mongoose from "mongoose";
import dotenv from 'dotenv' ;

dotenv.config();

const USERNAME = process.env.DB_USERNAME;
const PASSWORD = process.env.DB_PASSWORD;

const Connection = async () => {
    const URL = `mongodb://${USERNAME}:${PASSWORD}@ac-mawxwhb-shard-00-00.cvoujvr.mongodb.net:27017,ac-mawxwhb-shard-00-01.cvoujvr.mongodb.net:27017,ac-mawxwhb-shard-00-02.cvoujvr.mongodb.net:27017/?ssl=true&replicaSet=atlas-vn1uwx-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0`;

        await mongoose.connect(URL);
        console.log("MongoDB connected successfully");
};

export default Connection;

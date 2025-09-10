import mongoose from "mongoose";
import conversation from "./Conversation.js";

const MessagesSchema=new mongoose.Schema({
    conversationId:{
        type:String
    },
    senderId:{
        type:String
    },
    receiverId:{
        type:String
    },
    text:{
        type:String
    },
    type:{
        type:String
    }
},{
    timestamps:true
});
const message=mongoose.model('Message',MessagesSchema);

export default message;
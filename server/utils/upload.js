// import multer from "multer";
// import {GridFsStorage} from 'multer-gridfs-storage';
// import dotenv from 'dotenv';
// dotenv.config();

// const USERNAME=process.env.DB_USERNAME;
// const PASSWORD=process.env.DB_PASSWORD;

// const storage=new GridFsStorage({
//      URL :`mongodb://${USERNAME}:${PASSWORD}@ac-mawxwhb-shard-00-00.cvoujvr.mongodb.net:27017,ac-mawxwhb-shard-00-01.cvoujvr.mongodb.net:27017,ac-mawxwhb-shard-00-02.cvoujvr.mongodb.net:27017/?ssl=true&replicaSet=atlas-vn1uwx-shard-0&authSource=admin&retryWrites=true&w=majority&appName=Cluster0`,
//     //  options: {useUnifiedTopology:true, useNewUrlParser:true},
//      file:(request,file)=>{
//         const match =["image/png","image/jpg"];

//         if(match.indexOf(file.mimeType)===-1){
//             return `${Date.now()}-file-${file.originalname}`;
//         }
//         return{
//             bucketName:"photos",
//             filename:  `${Date.now()}-file-${file.originalname}`
//         }
//      }
// });

// export default multer({storage});



import mongoose from 'mongoose';
import dotenve from 'dotenv';
dotenve.config({path:"backend/config/config.env"});

export const connectDatabase=()=>{

    let DB_URI="";

    if(process.env.NODE_ENV==='DEVELOPMENT') DB_URI=process.env.DB_LOCAL_URI;
    if(process.env.NODE_ENV==='PRODUCTION') DB_URI=process.env.DB_URI;

    if (!DB_URI) {
      
        console.error("ERROR: MONGO_URI is not defined in environment variables.");
        return;
    }

    console.log(DB_URI);

   mongoose.connect(DB_URI).then(()=>{
     
     console.log('database is connected successfully');
   })
  
}


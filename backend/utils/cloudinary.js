import { v2 as cloudinary } from 'cloudinary';
import dotenv from 'dotenv';
import path from 'path'; // Add the native path module

// Fix: Use an absolute directory path so Node never misses the file
dotenv.config({ path: path.resolve('backend/config/config.env') });


cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    timeout: 60000
});


// upload avatar

export const upload_file = async (file, folder) => {
    try {
      
        const result = await cloudinary.uploader.upload(file, {
            resource_type: "auto",
            folder: folder,
            timeout: 120000
        });

       
        return {
            public_id: result.public_id,
            url: result.secure_url,
        };
    } catch (error) {
        console.error("Cloudinary Upload Error Details:", error);
        throw error; 
    }
};


// delete avatar

export const delete_file = async (file) => {
    try {
        const res = await cloudinary.uploader.destroy(file);
        console.log("Cloudinary Response:", res);
        if (res?.result === "ok") return true;
        return false;
    } catch (error) {
        console.error("Cloudinary Delete Error Details:", error);
        return false;
    }
};
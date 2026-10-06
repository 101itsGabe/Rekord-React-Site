import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import multer from "multerl";
dotenv.config();

cloudinary.config({
  cloud_name: "tbvdhqrd",
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

export async function uploadIMG() {
  const uploadResult = await cloudinary.uploader.upload();
}

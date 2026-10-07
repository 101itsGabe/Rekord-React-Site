import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
dotenv.config();
import db from "../models/db.js";

cloudinary.config({
  cloud_name: "tbvdhqrd",
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

export async function uploadIMG(
  playlistID,
  filePath,
  folder = "playlist-covers",
) {
  const uploadResult = await cloudinary.uploader.upload(filePath, { folder });
  if (!uploadResult) return;
  const res = db
    .prepare(`UPDATE playlists SET cover_url = @url WHERE id = @id`)
    .run({
      url: uploadResult.secure_url,
      id: playlistID,
    });
  console.log(
    db.prepare(`SELECT * FROM playlists WHERE id = ?`).get(playlistID),
  );
  return uploadResult;
}

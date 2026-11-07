import dotenv from "dotenv";
dotenv.config();
import express, { response } from "express";
import {
  getSong,
  getArtist,
  showSongs,
  showSongCount,
  checkSongDB,
  getSongByID,
  showAllArtists,
} from "./models/musicApi.js";
import {
  createUser,
  createGoogleUser,
  showUsers,
  getUserById,
  getUserByGID,
  getReview,
  addReview,
  getAllUserReviews,
} from "./models/usersApi.js";
import {
  getPlaylists,
  addPlaylist,
  getPlaylist,
  getPlaylistSongs,
  addSongToPlaylist,
} from "./models/playlistApi.js";
import multer from "multer";
import { uploadIMG } from "./models/cloudinaryApi.js";
import { OAuth2Client } from "google-auth-library";

//Theses are the links that your site would use!!!!!
/*
  ex. http://localhost:3001/api/auth?email=manngabe@gmail.com&username=Gabe&pic=picurl
*/
const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const upload = multer({
  dest: "/tmp",
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith("image/")),
});

const app = express();
app.use(express.json());
//Music DB
app.get("/api/artist/:query/:pageNum", async (req, res) => {
  //check my db first
  try {
    const data = await getArtist(req.params.query, req.params.pageNum);
    data.artists.forEach((element) => {
      //console.log(element.name + "\n");
    });
    res.json(data);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/song/:id", async (req, res) => {
  let song;
  try {
    song = checkSongDB(req.params.id);
    //console.log(song);
    if (song.length <= 0) {
      song = await getSongByID(req.params.id);
    }
    res.json(song);
  } catch (err) {
    console.log(err.message);
  }
});

app.get("/api/song", async (req, res) => {
  try {
    const { songQuery, artistQuery, pageNum } = req.query;
    const data = await getSong(songQuery, artistQuery, pageNum);
    return res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

//Users & Auth
app.post("/api/auth/createUser", (req, res) => {
  const { email, username, picUrl } = req.body;
  try {
    const user = createUser({ email, username, picUrl });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(409).json({ error: "Email or username already exists" });
  }
});

app.post("/api/auth/googleUser", express.json(), async (req, res) => {
  try {
    const ticket = await googleClient.verifyIdToken({
      idToken: req.body.credential,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const { sub, email, name, picture } = ticket.getPayload();

    let user = getUserByGID(sub);
    //Higher res 400px
    let newPic = picture.replace(/=s\d+-c$/, "=s400-c");
    if (!user) {
      user = createGoogleUser({
        googleID: sub,
        email,
        username: name,
        picUrl: newPic,
      });
    }
    res.json(user);
  } catch (err) {
    console.log(err.message);
    res.status(401).json({ error: "Invalid Google token" });
  }
});

app.get("/api/showUsers", async (req, res) => {
  showUsers();
});

app.get("/api/showSongs", async (req, res) => {
  showSongs();
});

app.get("/api/showSongCount", (req, res) => {
  showSongCount();
});

app.get("/api/getUser/:id", async (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

app.get("/api/user/:id/getPlaylists", (req, res) => {
  const data = getPlaylists(req.params.id);
  res.json(data);
});

app.post("/api/user/:userID/playlist", (req, res) => {
  const { userID, name, song } = req.body;
  const result = addPlaylist(userID, name, song);
  res.status(201).json({ id: result.lastInsertRowid, name });
});

app.get("/api/user/:userID/playlist/:playlistID", (req, res) => {
  const result = getPlaylist(req.params.playlistID);
  res.json(result);
});

app.get("/api/:playlistID/songs", (req, res) => {
  const result = getPlaylistSongs(req.params.playlistID);
  res.json(result);
});

app.post(
  "/api/user/:userID/addSongToPlaylist/:playlistID/:songID",
  (req, res) => {
    const { userID, playlistID, songID } = req.params;
    const result = addSongToPlaylist(songID, playlistID, userID);
    res.json(result);
  },
);

app.post(
  "/api/user/:userID/playlist/:playlistID/cover",
  upload.single("cover"),
  async (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ error: "No file" });
      const result = await uploadIMG(req.params.playlistID, req.file.path);
      res.json(result);
    } catch (err) {
      console.log(err.message);
      res.status(500).json({ error: "Upload Fialed" });
    }
  },
);

app.get("/api/showArtists", (req, res) => {
  console.log("Inside Showing artists");
  showAllArtists();
});
//reviews
app.get("/api/song/:songID/reviews/:userID", (req, res) => {
  let { songID, userID } = req.params;
  const result = getReview(userID, songID);
  if (!result) return res.status(404).json({ error: "Review not found" });
  res.json(result);
});

app.get("/api/user/reviews/:userID", (req, res) => {
  let { userID } = req.params;
  const result = getAllUserReviews(userID);
  res.json(result);
});

app.post("/api/user/:userID/review/:songID", (req, res) => {
  let { rating, review, songName, artistName } = req.body;
  let { userID, songID } = req.params;
  //Add to review table
  addReview(userID, songID, songName, artistName, rating, review);
});

app.listen(3001, "0.0.0.0", () => console.log("Server Running"));

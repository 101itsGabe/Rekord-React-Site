import dotenv from "dotenv";
dotenv.config();
import express, { response } from "express";
import { getSong, getArtist } from "./musicApi.js";
import { createUser, showUsers, getUserById } from "./models/users.js";

//Theses are the links that your site would use!!!!!
/*
  ex. http://localhost:3001/api/auth?email=manngabe@gmail.com&username=Gabe&pic=picurl
*/

const app = express();
app.use(express.json());
//Music DB
app.get("/api/artist/:query/:pageNum", async (req, res) => {
  const data = await getArtist(req.params.query, req.params.pageNum);
  data.artists.forEach((element) => {
    console.log(element.name + "\n");
  });
  res.json(data);
});

/*
app.get('/api/shows/:query', async (req, res) => {
  const data = await getShows(req.params.query);
  //onst data = await response.json();
  //console.log(JSON.stringify(data));
  res.json(data);
})
  */

app.get("/api/song/:query/:pageNum", async (req, res) => {
  const data = await getSong(req.params.query, req.params.pageNum);

  //console.log("Count: " + data.count)
  /*
      data.recordings.forEach((rec, i) => {
        console.log(`\n===== Song ${i + 1}: ${rec.title} =====`);
        console.log(JSON.stringify(rec, null, 2));
      });
      */

  res.json(data);
});

//Users & Auth
app.post("/api/createUser", (req, res) => {
  const { email, username, picUrl } = req.body;
  try {
    const user = createUser({ email, username, picUrl });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(409).json({ error: "Email or username already exists" });
  }
});

app.get("/api/showUsers", async (req, res) => {
  showUsers();
});

app.get("/api/getUser/:id", async (req, res) => {
  const user = getUserById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

app.listen(3001, "0.0.0.0", () => console.log("Server Running"));

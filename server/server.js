import dotenv from 'dotenv';
dotenv.config();
import express, { response } from 'express';
import { getSong, getArtist } from './musicApi.js';

const app = express();

app.get('/api/artist/:query/:pageNum', async (req, res) =>{
  const data = await getArtist(req.params.query, req.params.pageNum);
  data.artists.forEach(element => {
    console.log(element.name + "\n");
  });
  res.json(data);
})

/*
app.get('/api/shows/:query', async (req, res) => {
  const data = await getShows(req.params.query);
  //onst data = await response.json();
  //console.log(JSON.stringify(data));
  res.json(data);
})
  */

app.get('/api/song/:query/:pageNum', async (req, res) => {
  const data = await getSong(req.params.query, req.params.pageNum);

      //console.log("Count: " + data.count)
      /*
      data.recordings.forEach((rec, i) => {
        console.log(`\n===== Song ${i + 1}: ${rec.title} =====`);
        console.log(JSON.stringify(rec, null, 2));
      });
      */

  res.json(data);
})

app.listen(3001, '0.0.0.0', () => console.log('Server Running'));
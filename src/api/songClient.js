import Song from "../models/song";
import Artist from "../models/artist";

/*
export async function getShowDetails(query) {
  const response = await fetch(`/api/shows/${query}`);
  const data = await response.json(); // ✅ unpack the real body first
  return data;
};

/*
export async function getStartupShows() {
  const response = await fetch(`/api/shows/`);
  const data = await response.json();
  return data;
}
  */

export async function showSQLSong(id) {
  try {
    await fetch(`/api/song/${id}`);
  } catch (err) {
    console.error(err.message);
  }
}

export async function getSong(query, pageNum) {
  try {
    const response = await fetch(`/api/song/${query}/${pageNum}`);
    const data = await response.json();
    //console.log(data);
    //This would have to change once i start pulling from databse not api
    const convertedSongs = data.map((rec) => Song.fromApi(rec));
    //console.log("Converted Songs");
    //console.log(convertedSongs);
    return convertedSongs;
  } catch (err) {
    console.error(err.message);
  }
}

export async function getArtist(query, pageNum) {
  const response = await fetch(`/api/artist/${query}/${pageNum}`);
  const data = await response.json();
  return data.artist.map(Artist.fromApi);
}

export async function showSongs() {
  await fetch("/api/showSongs");
}

export async function showSongCount() {
  console.log("Inside Show Function");
  try {
    await fetch("/api/showSongCount");
  } catch (err) {
    console.log(err.message);
  }
}
//User and Auth functions

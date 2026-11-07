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

export async function getSong(songQuery, artistQuery, pageNum) {
  try {
    const params = new URLSearchParams({ songQuery, artistQuery, pageNum });
    const response = await fetch(`/api/song?${params}`);
    const data = await response.json();
    //console.log(data);
    if (data.source === "db") {
      //console.log(data.songs);
      return data.songs;
    }
    //const convertedSongs = data.songs.map((rec) => Song.fromApi(rec));
    //console.log(data.songs);
    return data.songs;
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
  //console.log("Inside Show Function");
  try {
    await fetch("/api/showSongCount");
  } catch (err) {
    console.log(err.message);
  }
}

export async function getSongByID(songID) {
  try {
    const response = await fetch(`/api/song/${songID}`);
    //console.log(response.json());
    return response.json();
  } catch (err) {
    console.log(err.message);
  }
}

export async function showAllArtists() {
  console.log("inside showing artrists");
  try {
    await fetch(`api/showArtists`);
  } catch (err) {
    console.log(err.message);
  }
}

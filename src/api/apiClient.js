import Song from "../models/song";
import Artist from "../models/artist";

/*
export async function getShowDetails(query) {
  const response = await fetch(`/api/shows/${query}`);
  const data = await response.json(); // ✅ unpack the real body first
  return data;
};
*/

export async function getStartupShows() {
  const response = await fetch(`/api/shows/`);
  const data = await response.json();
  return data;
}

export async function getSong(query, pageNum) {
  const response = await fetch(`/api/song/${query}/${pageNum}`);
  const data = await response.json();
  return data.recordings.map(Song.fromApi);
}

export async function getArtist(query, pageNum) {
  const response = await fetch(`/api/artist/${query}/${pageNum}`);
  const data = await response.json();
  return data.artist.map(Artist.fromApi);
}

//User and Auth

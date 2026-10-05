import db from "./db.js";
import { checkSongDB } from "./musicApi.js";

export function getPlaylists(id) {
  const res = db.prepare(`SELECT * FROM playlists WHERE user_id = ?`).all(id);
  //console.log(res);
  return res;
}

export function addPlaylist(userID, name, song = null) {
  /*
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    */
  const res = db
    .prepare(`INSERT INTO playlists(user_id, name) VALUES (@user_id, @name)`)
    .run({
      user_id: userID,
      name: name,
    });

  return res;
}

export function getPlaylist(playlistID) {
  const res = db.prepare(`SELECT * FROM playlists WHERE id =?`).get(playlistID);
  return res;
}

export function getPlaylistSongs(playlistID) {
  const songs = db
    .prepare(`SELECT * FROM playlist_songs WHERE playlist_id = ?`)
    .all(playlistID);
  const result = [];
  for (const s of songs) {
    console.log(s);
    const song = checkSongDB(s.song_id);
    console.log(song);
  }
  return result;
}

export function addSongToPlaylist(songID, playlistID, userID) {
  console.log("inside adding song to playlist");
  console.log(
    "song: " + songID + "plsylist: " + playlistID + " user: " + userID,
  );
  return db
    .prepare(
      `INSERT INTO playlist_songs(song_id, playlist_id, added_by)
       VALUES (@song_id, @playlist_id, @added_by)`,
    )
    .run({ song_id: songID, playlist_id: playlistID, added_by: userID });

  console.log(res);
}

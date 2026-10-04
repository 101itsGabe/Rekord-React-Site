import db from "./db.js";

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

export async function addSong({ songID, playlistID, userID }) {}

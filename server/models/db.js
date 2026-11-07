import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("database.db");
db.exec("PRAGMA foreign_keys = ON");

function init() {
  console.log;
  db.exec(`
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        google_id TEXT UNIQUE,
        email TEXT NOT NULL UNIQUE,
        username TEXT,
        pic_url TEXT,
        created_on TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS playlists(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        description TEXT,
        cover_url TEXT,
        song_amount INTEGER
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS songs(
        id TEXT PRIMARY KEY,
        title TEXT,
        artist_id TEXT,
        artist_name TEXT,
        length_ms INTEGER,
        release_date TEXT,
        cover_url TEXT,
        album_id TEXT,
        album TEXT,
        release_id TEXT,
        release_group_id TEXT
    );

    CREATE TABLE IF NOT EXISTS artists(
     id TEXT NOT NULL PRIMARY KEY,
     name TEXT NOT NULL,
     birth_date TEXT,
     area_city TEXT,
     area_country TEXT,
     gender TEXT
    );

    CREATE TABLE IF NOT EXISTS song_features(
        song_id TEXT NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
        song_name TEXT,
        artist_id TEXT NOT NULL REFERENCES artists(id) ON DELETE CASCADE,
        artist_name TEXT
    );

    CREATE TABLE IF NOT EXISTS playlist_songs(
        song_id TEXT NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
        playlist_id INTEGER NOT NULL REFERENCES playlists(id) ON DELETE CASCADE,
        added_by INT REFERENCES users(id) ON DELETE SET NULL,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        position INT,
        PRIMARY KEY (playlist_id, song_id)
    );

    CREATE TABLE IF NOT EXISTS song_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  song_id TEXT NOT NULL REFERENCES songs(id) ON DELETE CASCADE,
  song_name TEXT,
  artist_name TEXT,
  rating INTEGER,
  review TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, song_id)
);

    `);
}
//id, title, artist, album, lengthMs, releaseDate, releaseGroupID
init();

export default db;

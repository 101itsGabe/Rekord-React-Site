import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("database.db");
db.exec("PRAGMA foreign_keys = ON");

function init() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        google_id TEXT UNIQUE,
        email TEXT NOT NULL UNIQUE,
        username TEXT,
        pic_url TEXT,
        created_on TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS playlist(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        song_id TEXT,
        user_id INTEGER,
        username TEXT,
        title TEXT,
        artist TEXT,
        album TEXT,
        pic_url TEXT,
        UNIQUE (user_id, song_id)
    );

    CREATE TABLE IF NOT EXISTS songs(
        id TEXT PRIMARY KEY,
        title TEXT,
        artist_id TEXT,
        artist_name TEXT,
        length_ms INTEGER,
        release_date TEXT,
        cover_url TEXT
    )

    
    `);
}
//id, title, artist, album, lengthMs, releaseDate, releaseGroupID
init();

export default db;

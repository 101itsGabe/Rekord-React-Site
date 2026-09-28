import { Database } from "sqlite3";

const db = new Database("database.db");
db.pragma("foreign_keys = ON");

function init() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT NOT NULL UNIQUE,
        username TEXT,
        pic_url TEXT,
        created_on TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS playlist
        song_id INTEGER UNIQUE,
        user_id INTEGER UNIQUE,
        username TEXT,
        title TEXT,
        artist TEXT,
        album TEXT,
        pic_url TEXT,

    `);
}

init();

export default db;

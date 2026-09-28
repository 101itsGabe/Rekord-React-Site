import db from "./db.js";

export default class User {}

export function createUser({ email, name, picUrl }) {
  const result = db
    .prepare("INSERT INTO users(email,name,pic_url) VALUES (?, ?, ?)")
    .run(email, name, picUrl);
}

export function getUserById(id) {
  return db.prepare("SELECT * FROM users WHERE id = ?").get(id);
}

import db from "./db.js";

export default class User {}

export function showUsers() {
  const allUsers = db.prepare("SELECT * FROM users").all();
  console.log(allUsers);
}

export function createGoogleUser({ googleID, email, username, picUrl }) {
  db.prepare(
    `
      INSERT INTO users(email, username, pic_url, google_id)
      VALUES (@email, @username, @pic_url, @google_id)
    `,
  ).run({
    email,
    username,
    pic_url: picUrl,
    google_id: googleID,
  });

  return getUserByGID(googleID);
}

export function createUser({ email, username, picUrl }) {
  //console.log("Creating User inside user.js");
  const result = db
    .prepare("INSERT INTO users(email,username,pic_url) VALUES (?, ?, ?)")
    .run(email, username, picUrl);

  const id = result.lastInsertRowid;
  return getUserById(id);
}

export function getUserById(id) {
  const res = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
  return res;
}

export function getUserByEmail(email) {
  return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
}

export function getUserByGID(id) {
  return db.prepare("SELECT * FROM users WHERE google_id = ?").get(id);
}

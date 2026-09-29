import db from "./db.js";

export default class User {}

export function showUsers() {
  const allUsers = db
    .prepare(
      `
        SELECT * FROM users
        `,
    )
    .all();
  console.log(allUsers);
}
export function createUser({ email, name, picUrl }) {
  console.log("Creating User inside user.js");
  db.prepare("INSERT INTO users(email,username,pic_url) VALUES (?, ?, ?)").run(
    email,
    name,
    picUrl,
  );
}

export function getUserById(id) {
  const res = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
  return res;
}

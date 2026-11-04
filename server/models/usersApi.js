import db from "./db.js";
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

export function getReview(userID, songID) {
  const res = db
    .prepare(
      `SELECT * FROM song_reviews
    WHERE user_id = ? AND song_id = ? 
    `,
    )
    .get(userID, songID);
  console.log(JSON.stringify(res));
  return res;
}

export function addReview(
  userID,
  songID,
  songName,
  artistName,
  rating,
  review,
) {
  //console.log(userID, songID, rating, review);
  const res = db
    .prepare(
      `INSERT INTO song_reviews(user_id, song_id, song_name, artist_name, rating, review)
    VALUES(@user_id, @song_id, @song_name, @artist_name, @rating, @review)`,
    )
    .run({
      user_id: userID,
      song_id: songID,
      song_name: songName,
      artist_name: artistName,
      rating: rating,
      review: review,
    });
}

export function getAllUserReviews(userID) {
  const res = db
    .prepare(
      `SELECT * FROM song_reviews
    WHERE user_id = ?
    ORDER BY created_at DESC
    LIMIT 5`,
    )
    .all(userID);
  //console.log(JSON.stringify(res));
  return res;
}

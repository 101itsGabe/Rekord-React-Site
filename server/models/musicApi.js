import db from "./db.js";

const baseURL = "https://musicbrainz.org/ws/2/";

export async function getSong(query, pageNum) {
  const newQ = newQuery(query);
  //const baseURL = "https://musicbrainz.org/ws/2/";
  const offset = pageNum * 10;
  const seen = new Map();
  const result = checkSongByQuery(query);
  if (result.length > 0) {
    return { source: "db", songs: result };
  }
  const url =
    baseURL +
    `recording?query=${encodeURIComponent(newQ)}&limit=10&offset=${offset}&fmt=json`;
  let mbRes = await fetch(url, {
    headers: { "User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)" },
  });
  if (mbRes.status === 503) {
    await new Promise((r) => setTimeout(r, 2000));
    mbRes = await fetch(url, {
      headers: { "User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)" },
    });
  }
  if (!mbRes.ok) {
    const body = await mbRes.text();
    throw new Error(`MusicBrainz ${mbRes.status}: ${body}`);
  }
  const data = await mbRes.json();
  if (data.recordings.length <= 0 || !data.recordings) {
    console.log("Nothing came up");
    return { source: "mb", songs: data.recordings };
  } else {
    data.recordings.forEach((song) => {
      const dbSong = addSongToDB(song);
      if (!seen.has(dbSong.id)) seen.set(dbSong.id, dbSong);
    });
  }

  const sorted = [...seen.values()].sort((a, b) => b.score - a.score);
  return { source: "mb", songs: sorted };
}

export function getAlbum() {}

export function checkSongDB(id) {
  return db.prepare(`SELECT * FROM songs WHERE id = ?`).get(id);
}

export function showSongCount() {
  console.log(db.prepare("SELECT COUNT(*) AS count FROM songs").get().count);
}

export function addSongToDB(song) {
  const releaseId = song.releases?.[0]?.id;
  //console.log(song);
  const coverUrl = releaseId
    ? `https://coverartarchive.org/release/${releaseId}/front-250`
    : null;
  db.prepare(
    `
      INSERT OR IGNORE INTO songs(id, title, artist_id, artist_name, length_ms, release_date, cover_url, album, release_id, release_group_id)
      VALUES (@id, @title, @artist_id, @artist_name, @length_ms, @release_date, @cover_url, @album, @release_id, @release_group_id)
    `,
  ).run({
    id: song.id,
    title: song.title ?? null,
    artist_id: song["artist-credit-id"] ?? null,
    artist_name: song["artist-credit"]?.[0]?.name ?? null,
    length_ms: song.length ?? null,
    release_date:
      song["first-release-date"] || song.releases?.[0]?.date || null,
    cover_url: coverUrl ?? null,
    album: song["releases"]?.[0].title || null,
    release_id: song["releases"]?.[0].id ?? "",
    release_group_id: song.releases?.[0]?.["release-group"]?.id ?? "",
  });
  return checkSongDB(song.id);
}

export function checkSongByQuery(query) {
  //The g at the end is global finds every match
  const newQ = query.replace(/['’`]/g, "");
  const words = newQ.split(/\s+/);
  const clean = `(REPLACE(REPLACE(title, '''', ''), '’', '') LIKE ?)`;
  const conditions = [];
  const params = [];

  for (const word of words) {
    conditions.push(`(${clean} OR artist_name LIKE ?)`);
    params.push(`%${word}%`, `%${word}%`);
  }
  let sqlQ = conditions.join(" AND ");
  const res = db
    .prepare(
      `SELECT * FROM songs
      WHERE ${sqlQ}
    `,
    )
    .all(...params);

  return res;
}
export function showSongs() {
  console.log(db.prepare(`SELECT title, artist_name FROM songs`).all());
}
export async function getArtist(query, pageNum) {
  const baseURL = "https://musicbrainz.org/ws/2/";
  const offset = pageNum * 10;
  const url =
    baseURL +
    `artist?query=${encodeURIComponent(query)}&limit=10&offset=${offset}&fmt=json`;
  const mbRes = await fetch(url, {
    headers: { "User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)" },
  });
  if (!mbRes.ok) {
    throw new Error(`MusicBrainz ${mbRes.status}: ${mbRes.text()}`);
  }
  const data = await mbRes.json();
  return data;
}

export function newQuery(query) {
  const words = query
    .toLowerCase()
    .split(/\s+/)
    .map((w) => {
      if (w.length >= 2) {
        return `${w}~`;
      }
      return w;
    });
  return words
    .map((w) => {
      return `(recording:${w} OR artist:${w})`;
    })
    .join(" AND ");
}

export async function getSongByID(songID) {
  const url =
    baseURL +
    `recoding/${encodeURIComponent(songID)}?fmt=json&inc=artists+releases+release-groups`;
  const mbRes = await fetch(url, {
    headers: { "User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)" },
  });
  if (!mbRes.ok) {
    throw new Error(`MusicBrainz ${mbRes.status}: ${mbRes.text()}`);
  }
  const data = mbRes.json();
  return data;
}

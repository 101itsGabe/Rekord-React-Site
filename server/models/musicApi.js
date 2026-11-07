import db from "./db.js";

const baseURL = "https://musicbrainz.org/ws/2/";

export async function getSong(songQuery, artistQuery, pageNum) {
  //const baseURL = "https://musicbrainz.org/ws/2/";
  const offset = pageNum * 10;
  const seen = new Map();
  const newQ = `(${newQuery(songQuery)} AND artist:"${artistQuery}"~1)`;
  /*
  const result = checkSongByQuery(query);
  if (result.length > 0) {
    return { source: "db", songs: result };
  }
    */
  const url =
    baseURL +
    `recording?query=${encodeURIComponent(newQ)}&limit=10&offset=${offset}&fmt=json`;
  console.log("\n", url, "\n");
  let mbRes = await fetch(url, {
    headers: { "User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)" },
  });
  //Redo the fetch if need be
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
  //adding artists
  let artists = [];
  let songsUsed = [];
  if (data.recordings.length <= 0 || !data.recordings) {
    console.log("Nothing came up");
    return { source: "mb", songs: data.recordings };
  } else {
    data.recordings.forEach((song) => {
      const found = songsUsed.find(
        (curSong) =>
          curSong.title === song.title &&
          curSong["artist-credit"][0].name === song["artist-credit"][0].name,
      );
      const type = song["releases"]?.[0]?.["release-group"]?.["primary-type"];
      if (!found && (type === "Album" || type === "Single")) {
        songsUsed.push(song);
        const dbSong = addSongToDB(song);
        if (!seen.has(dbSong.id)) seen.set(dbSong.id, dbSong);
        song["artist-credit"].forEach((credit) => {
          artists.push(credit.artist);
        });
      }
    });
    songsUsed = [];
    artists.forEach(async (artist) => {
      addArtistToDB(artist);
    });
  }

  const sorted = [...seen.values()].sort((a, b) => b.score - a.score);
  //console.log(sorted);
  return { source: "mb", songs: sorted };
}

export function getAlbum() {}

export function checkArtistDB(id) {
  return db.prepare(`SELECT * FROM artists WHERE id = ?`.get(id));
}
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
      INSERT OR IGNORE INTO songs(id, title, artist_id, artist_name, length_ms, release_date, cover_url, album_id, album, release_id, release_group_id)
      VALUES (@id, @title, @artist_id, @artist_name, @length_ms, @release_date, @cover_url, @album_id, @album, @release_id, @release_group_id)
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
    album_id: song["releases"]?.[0].id || null,
    album: song["releases"]?.[0].title || null,
    release_id: song["releases"]?.[0].id ?? "",
    release_group_id: song.releases?.[0]?.["release-group"]?.id ?? "",
  });
  return checkSongDB(song.id);
}

export function showAllArtists() {
  console.log(db.prepare(`SELECT * FROM artists`).all());
}
export async function addArtistToDB(artist) {
  const res = db
    .prepare(`SELECT * FROM artists WHERE id = ? OR name LIKE ?`)
    .all(artist.id, artist.name);
  if (res.length === 0) {
    const curArtist = await getArtistByID(artist.id);
    const sucess = db
      .prepare(
        `INSERT OR IGNORE INTO artists(id, name, birth_date, area_city, area_country, gender)
            VALUES(@id, @name, @birth_date,@area_city, @area_country, @gender)`,
      )
      .run({
        id: curArtist.id,
        name: curArtist.name,
        birth_date: curArtist["life-span"].begin ?? null,
        area_city:
          curArtist["begin-area"]?.name ??
          curArtist["area"]?.["sort-name"] ??
          null,
        area_country: curArtist.country ?? null,
        gender: curArtist.gender ?? null,
      });
  }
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
    const body = await mbRes.text();
    throw new Error(`MusicBrainz ${mbRes.status}: ${bidy}`);
  }
  const data = await mbRes.json();
  return data;
}

export async function getArtistByID(id) {
  const url = baseURL + `artist/${encodeURIComponent(id)}?fmt=json`;
  const mbRes = await fetch(url, {
    headers: { "User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)" },
  });
  if (!mbRes.ok) {
    const body = await mbRes.text();
    throw new Error(`MusicBrainz ${mbRes.status}: ${body}`);
  }
  const data = mbRes.json();
  return data;
}

export function newQuery(query) {
  const words = query
    .trim()
    .toLowerCase()
    .replace(/['’`]/g, "")
    .split(/\s+/)
    .map((w) => {
      if (w.length >= 2) {
        return `${w}~1`;
      }
      return w;
    });
  return words
    .map((w) => {
      return `recording:${w}`;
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

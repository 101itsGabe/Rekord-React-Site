import db from "./models/db.js";
export async function getSong(query, pageNum) {
  const newQ = newQuery(query);
  const baseURL = "https://musicbrainz.org/ws/2/";
  const offset = pageNum * 10;
  const seen = new Map();

  //Once db is set up check by song title or artist or both
  console.log("newQ Length: " + newQ.length);
  for (const q of newQ) {
    const url =
      baseURL +
      `recording?query=${encodeURIComponent(q)}&limit=10&offset=${offset}&fmt=json`;
    const mbRes = await fetch(url, {
      headers: { "User-Agent": "GTrackList/0.1.0 (manngabe@gmail.com)" },
    });
    if (mbRes.status === 503) {
      await new Promise((r) => setTimeout(r, 2000));
      mbRes = await fetch(url, { headers });
    }
    if (!mbRes.ok) {
      const body = await mbRes.text();
      throw new Error(`MusicBrainz ${mbRes.status}: ${body}`);
    }
    const data = await mbRes.json();
    if (data.recordings.length <= 0 || !data.recordings) {
      console.log("Nothing came up");
    } else {
      data.recordings.forEach((song) => {
        addSongToDB(song);
        if (!seen.has(song.id)) seen.set(song.id, song);
      });
    }
  }
  /*
  console.log(
    "\n",
    [...seen.values()].map((x) => x.title + " " + x["artist-credit"][0].name),
  );
  */
  return [...seen.values()].sort((a, b) => b.score - a.score);
}

export function checkSongDB(id) {
  return db.prepare(`SELECT * FROM songs WHERE id = ?`).get(id);
}

export function showSongCount() {
  console.log(db.prepare("SELECT COUNT(*) AS count FROM songs").get().count);
}

export function addSongToDB(song) {
  const releaseId = song.releases?.[0]?.id;
  const coverUrl = releaseId
    ? `https://coverartarchive.org/release/${releaseId}/front-250`
    : null;
  db.prepare(
    `
      INSERT OR IGNORE INTO songs(id, title, artist_id, artist_name, length_ms, release_date, cover_url)
      VALUES (@id, @title, @artist_id, @artist_name, @length_ms, @release_date, @cover_url)
    `,
  ).run({
    id: song.id,
    title: song.title ?? null,
    artist_id: song["artist-credit-id"] ?? null,
    artist_name: song["artist-credit"]?.[0]?.name ?? null,
    length_ms: song.length ?? null,
    release_date:
      song["first-release-date"] || song.releases?.[0]?.date || null,
    cover_url: coverUrl,
  });
}

export function checkSongByQuery(query) {
  return db
    .prepare(
      `
    SELECT * FROM songs
    WHERE title LIKE ?
    ORDER BY title
    LIMIT 10
  `,
    )
    .all(`%${query}%`);
}
export function showSongs() {
  console.log(db.prepare(`SELECT * FROM songs`).all());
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
  const words = query.trim().split(/\s+/); //sepereated by whitespace
  const variants = [];
  //variants.push(`recording:"${query}~"`);
  //variants.push(`recording:${words.join(" AND ")}`);
  const fuzzWords = words.map((w) => `${w}~`); // array
  variants.push(fuzzWords.join(" ")); // string version

  for (let i = 1; i < fuzzWords.length; i++) {
    if (
      i === 1 ||
      i === fuzzWords.length - 1 ||
      i === 2 ||
      i === fuzzWords.length - 2
    ) {
      const left = fuzzWords.slice(0, i).join(" ");
      const right = fuzzWords.slice(i).join(" ");
      variants.push(`artist:${left} AND recording:${right}`);
      variants.push(`recording:${left} AND artist:${right}`);
    }
  }

  console.log(variants);
  return variants;
}

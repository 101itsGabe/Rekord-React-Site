// src/models/Song.js
export default class Song {
  constructor({
    id,
    title,
    artist,
    album,
    releaseID,
    lengthMs,
    releaseDate,
    releaseGroupID,
  }) {
    this.id = id;
    this.title = title;
    this.artist = artist;
    this.album = album;
    this.lengthMs = lengthMs;
    this.releaseDate = releaseDate;
    this.releaseGroupID = releaseGroupID;
    this.releaseID = releaseID;
  }

  // Build a Song from one item in data.recordings
  static fromApi(rec) {
    return new Song({
      id: rec.id,
      title: rec.title,
      artist: rec["artist-credit"]?.[0]?.name ?? "Unknown artist",
      album: rec.releases?.[0]?.title ?? "Unknown album",
      releaseGroupID: rec.releases?.[0]?.["release-group"]?.id ?? "",
      releaseID: rec.releases?.[0]?.id ?? "",
      lengthMs: rec.length ?? null,
      releaseDate: rec["first-release-date"] ?? null,
    });
  }

  // A method: logic that belongs to a song
  get duration() {
    if (this.lengthMs == null) return "?:??";
    const totalSec = Math.round(this.lengthMs / 1000);
    const min = Math.floor(totalSec / 60);
    const sec = String(totalSec % 60).padStart(2, "0");
    return `${min}:${sec}`;
  }

  get coverUrl() {
    return this.releaseGroupID
      ? `https://coverartarchive.org/release-group/${this.releaseGroupID}/front-250` // could build a Cover Art Archive URL here later
      : null;
  }
}

/*
  {
    id: "b9ad642e-b012-41c7-b72a-42cf4911f9ff",
    title: "LAST ANGEL",
    artist-credit: [
      {
        name: "倖田來未",
        joinphrase: " feat. ",
        artist: {
          id: "455641ea-fff4-49f6-8fb4-49f961d8f1ac",
          name: "倖田來未",
          disambiguation: "",
          sort-name: "Koda, Kumi"
        }
      },
      {
        name: "東方神起",
        joinphrase: "",
        artist: {
          id: "05cbaf37-6dc2-4f71-a0ce-d633447d90c3",
          name: "東方神起",
          disambiguation: "",
          sort-name: "Tohoshinki"
        }
      }
    ],
    disambiguation: "",
    length: 230000,
    video: false,
    isrcs: ["JPB600760301"],
    releases: [
      {
        id: "c33dee6a-e053-4272-84ad-dfeef3f48c8a",
        title: "LAST ANGEL",
        some properties omitted to keep this example shorter, see the release results for the full format 
      },
      {
        id: "601a4558-e416-410b-a64c-857fc133b75c",
        title: "Kingdom",
         some properties omitted to keep this example shorter, see the release results for the full format 
      }
    ]
  }
*/

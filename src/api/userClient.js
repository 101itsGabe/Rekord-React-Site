export async function createUser(email, username, picUrl) {
  const user = await fetch("/api/auth/createUser/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, username, picUrl }),
  });
  if (!user.ok) throw new Error("Could not create user");
  return await user.json();
}

export async function authGoogleUser(credential) {
  const user = await fetch("/api/auth/googleUser", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credential),
  });
  if (!user.ok) throw new Error("Could not create user");
  return await user.json();
}

export async function showUsers() {
  await fetch("/api/showUsers");
}
export async function getUser(id) {
  //console.log("inside authclient getUser");
  const res = await fetch(`/api/getUser/${id}`);
  return res.json();
}

export async function getPlaylists(userID) {
  const res = await fetch(`/api/user/${userID}/getPlaylists`);
  //console.log("inside getPlaylists");
  //console.log(JSON.stringify(res));
  return res.json();
}

export async function getPlaylist(userID, playlistID) {
  const res = await fetch(`/api/user/${userID}/playlist/${playlistID}`);
  return res.json();
}

export async function getPlaylistSongs(playlistID) {
  const res = await fetch(`/api/${playlistID}/songs`);
  return res.json();
}

export async function addPlaylist(userID, name, song = null) {
  const res = await fetch(`/api/user/${userID}/playlist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userID: userID,
      name: name,
    }),
  });
  if (!res.ok) throw new Error("Could not create Playlist");
  return await res.json();
}

export async function addSongToPlaylist({ userID, playlistID, songID }) {
  const res = await fetch(
    `/api/user/${userID}/addSongToPlaylist/${playlistID}/${songID}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userID: userID,
        playlistID: playlistID,
        songID: songID,
      }),
    },
  );
  if (!res.ok) throw new Error("Could not add song to playlist");
}

export async function uploadPlaylistCover(userID, playlistID, file) {
  const formData = new FormData();
  formData.append("cover", file);

  const res = await fetch(`/api/user/${userID}/playlist/${playlistID}/cover`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) throw new Error("Upload Failed");
  return res.json();
}

export async function getReview(songID, userID) {
  try {
    const res = await fetch(`/api/song/${songID}/reviews/${userID}`);
    if (!res.ok) {
      //console.log("Could not get review");
      return null;
    }
    //console.log(res.json());
    return res.json();
  } catch (err) {
    console.log(err.message);
  }
}

export async function getAllUserReviews(userID) {
  try {
    const res = await fetch(`/api/user/reviews/${userID}`);
    if (!res.ok) {
      return null;
    }
    return res.json();
  } catch (err) {
    console.log(err.message);
  }
}

export async function addReview(
  userID,
  songID,
  songName,
  artistName,
  rating,
  review,
) {
  try {
    const res = await fetch(`/api/user/${userID}/review/${songID}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        rating: rating,
        review: review,
        songName: songName,
        artistName: artistName,
      }),
    });
    //sconsole.log(res.json());
  } catch (err) {
    console.log(err.message);
  }
}

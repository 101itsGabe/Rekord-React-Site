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

export async function getPlaylists(id) {
  const res = await fetch(`/api/user/${id}/getPlaylists`);
  //console.log("inside getPlaylists");
  //console.log(JSON.stringify(res));
  return res.json();
}

export async function addPlaylist(userID, name, song = null) {
  console.log(userID);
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

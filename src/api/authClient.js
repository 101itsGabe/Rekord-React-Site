export async function createUser(email, username, picUrl) {
  const user = await fetch("/api/createUser/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, username, picUrl }),
  });
  if (!user.ok) throw new Error("Could not create user");
  return await user.json();
}

export async function showUsers() {
  await fetch("/api/showUsers");
}

export async function getUser(id) {
  console.log("inside authclient getUser");
  const res = await fetch(`/api/getUser/${id}`);
  return res.json();
}

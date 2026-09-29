export async function createUser() {
  await fetch("/api/createUser");
}

export async function showUsers() {
  await fetch("/api/showUsers");
}

export async function getUser(id) {
  console.log("inside authclient getUser");
  const res = await fetch(`/api/getUser/${id}`);
  return res.json();
}

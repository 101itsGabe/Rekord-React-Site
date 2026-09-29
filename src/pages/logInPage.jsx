import { createUser } from "../api/authClient";
import { showUsers } from "../api/authClient";
import { useUser } from "../components/userContext";
import { getUser } from "../api/authClient";

export function LogIn({ setPage }) {
  const { setUser } = useUser();
  function handleSignUp() {
    setPage(3);
  }

  async function handleLogIn() {
    console.log("Logging in");
    setUser(await getUser(1));
    setPage(2);
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        alignContent: "center",
        padding: 10,
        gap: 20,
        backgroundColor: "#282c34",
        minHeight: "100vh",
      }}
    >
      <button onClick={handleSignUp}>Sign Up</button>
      <button onClick={handleLogIn}>Log In</button>
      <button onClick={showUsers}>Show Users</button>
    </div>
  );
}

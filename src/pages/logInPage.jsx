import { createUser } from "../api/authClient";
import { showUsers } from "../api/authClient";
import { useUser } from "../components/userContext";
import { getUser } from "../api/authClient";

export function LogIn({ setPage }) {
  const { setUser } = useUser();
  function handleSignUp() {
    //createUser("manngabe@gmail.com", "Gabe", "urMom");
    setPage(0);
  }

  async function handleLogIn() {
    console.log("Logging in");
    setUser(await getUser(1));
    setPage(2);
  }

  return (
    <div>
      <button onClick={handleSignUp}>Sign Up</button>
      <button onClick={handleLogIn}>Log In</button>
      <button onClick={showUsers}>Show Users</button>
    </div>
  );
}

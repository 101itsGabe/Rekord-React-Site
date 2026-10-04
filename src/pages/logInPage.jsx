import { createUser } from "../api/userClient";
import { showUsers } from "../api/userClient";
import { useUser } from "../components/userContext";
import { getUser, authGoogleUser } from "../api/userClient";
import { GoogleLogin } from "@react-oauth/google";

export function LogIn({ setPage }) {
  const { setUser } = useUser();
  function handleSignUp() {
    setPage(3);
  }

  async function handleGoogleLogin(credential) {
    try {
      const user = await authGoogleUser(credential);
      setUser(user);
      setPage(0);
    } catch (err) {
      console.log(err.message);
      throw Error(err);
    }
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
      <h1>Welcome TO Katalog</h1>
      <button onClick={handleSignUp}>Sign Up</button>
      <button onClick={handleLogIn}>Log In</button>
      <GoogleLogin
        onSuccess={async (credentialResponse) => {
          try {
            await handleGoogleLogin(credentialResponse);
          } catch (err) {
            console.log(err.message);
          }
        }}
        onError={() => console.error("Google login failed")}
      />
      <button onClick={showUsers}>Show Users</button>
    </div>
  );
}

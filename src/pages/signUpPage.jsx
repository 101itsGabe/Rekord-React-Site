import { useState } from "react";
import "../main.css";
import googlePNG from "../pics/google.png";
import { createUser, authGoogleUser } from "../api/authClient";
import { useUser } from "../components/userContext";
import { GoogleLogin } from "@react-oauth/google";

export function SignUp({ setPage }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const { setUser } = useUser();

  const handleGoogleSignUp = async (credential) => {
    try {
      const user = await authGoogleUser(credential);
      setUser(user);
      setPage(0);
    } catch (err) {
      console.log(err.message);
      throw Error(err);
    }
  };

  const handleSingUp = async (isGoogle) => {
    try {
      const user = await createUser(email, username, "tempURL");
      setUser(user);
      setPage(0);
    } catch (err) {
      throw Error(err);
    }
  };
  return (
    <div className="sign-up">
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Enter username..."
        className="sign-up-text"
      />
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email..."
        className="sign-up-text"
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <button onClick={handleSingUp} className="sign-up-btn">
          Sign Up
        </button>
        <GoogleLogin
          onSuccess={async (credentialResponse) => {
            try {
              await handleGoogleSignUp(credentialResponse);
            } catch (err) {
              console.log(err.message);
            }
          }}
          onError={() => console.error("Google login failed")}
        />
      </div>
    </div>
  );
}
/*
<button className="sign-up-btn"
                onClick={handleSingUp(true)}>
          <div style={{ padding: 5 }}>
            <text>Google Sign Up</text>
            <img
              src={googlePNG}
              style={{
                width: 30,
                height: 30,
                borderRadius: 30,
              }}
            />
          </div>
        </button> */

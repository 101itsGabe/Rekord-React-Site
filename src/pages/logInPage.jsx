import { createUser } from "../api/userClient";
import { showUsers } from "../api/userClient";
import { useUser } from "../components/userContext";
import { getUser, authGoogleUser } from "../api/userClient";
import { GoogleLogin } from "@react-oauth/google";
import { Link, Routes, Route, useNavigate } from "react-router-dom";
import { SearchPage } from "./searchPage";
import { useEffect, useState, Text } from "react";

export function LogIn() {
  const navigate = useNavigate();
  const { setUser } = useUser();
  function handleSignUp() {}

  async function handleGoogleLogin(credential) {
    try {
      const user = await authGoogleUser(credential);
      if (!user) {
        throw new Error("User is null");
      }
      setUser(user);
    } catch (err) {
      console.log(err.message);
    }
  }

  async function handleLogIn() {
    console.log("Logging in");
    setUser(await getUser(1));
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

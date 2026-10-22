import "./App.css";
import { useState } from "react";
import { SearchPage } from "./pages/searchPage";
import { LogIn } from "./pages/logInPage";
import { UserPage } from "./pages/userPage";
import { SignUp } from "./pages/signUpPage";
import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router-dom";
import { useUser } from "./components/userContext.jsx";
import { PlaylistPage } from "./pages/playlistPage";
import { SongPage } from "./pages/songPage";

function App() {
  const { user } = useUser();

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/search" replace /> : <LogIn />}
        />
        <Route
          path="/user/:userId/*"
          element={user ? <UserPage /> : <Navigate to="/" replace />}
        />
        <Route path="/signUp" element={<SignUp />} />
        <Route
          path="/search"
          element={user ? <SearchPage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/user/:userId/playlist/:playlistId"
          element={user ? <PlaylistPage /> : <Navigate to="/" replace />}
        />
        <Route
          path="/song/:id"
          element={user ? <SongPage /> : <Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

export default App;

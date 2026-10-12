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
  /*
  const [curPage, setPage] = useState(1);

  if (curPage === 0) return <SearchPage setJSX={setPage} />;
  else if (curPage === 1) return <LogIn setPage={setPage} />;
  else if (curPage === 2) return <UserPage />;
  else if (curPage === 3) return <SignUp setPage={setPage} />;
  */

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

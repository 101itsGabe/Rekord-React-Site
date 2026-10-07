import { useState, useEffect } from "react";
import noCvr from "../pics/noCvr.png";
import { Route, Routes, useNavigate } from "react-router-dom";
import { PlaylistPage } from "../pages/playlistPage.jsx";
import { useUser } from "./userContext";

export function PlaylistList({ playlists }) {
  const navigate = useNavigate();
  const { user } = useUser();

  const goToPlaylistPage = (playlist) => {
    navigate(`/user/${user.id}/playlist/${playlist.id}`);
  };
  return (
    <div>
      <ul>
        {playlists.map((obj) => (
          <li key={obj.id}>
            <button
              className="playlist-card"
              onClick={() => {
                goToPlaylistPage(obj);
              }}
            >
              <img style={{ borderRadius: 15 }} src={obj.cover_url || noCvr} />
              <text>{obj.name}</text>
            </button>
          </li>
        ))}
      </ul>
      <Routes>
        <Route path="/playlist/*" element={PlaylistPage} />
      </Routes>
    </div>
  );
}

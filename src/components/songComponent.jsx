import { showSQLSong } from "../api/apiClient.js";
import noCvr from "../pics/noCvr.png";
import { useState, useEffect } from "react";
import { BarLoader } from "react-spinners";

export function SongArr({ searchArr }) {
  const handleSQL = async (song) => {
    try {
      await showSQLSong(song.id);
    } catch (err) {
      console.error(err.message);
    }
  };
  return (
    <ul className="song-list">
      {searchArr.map((obj) => (
        <li key={obj.id}>
          <div className="song-div">
            <img
              src={obj.coverUrl || noCvr}
              alt={obj.title}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.onerror = null; // prevents an infinite loop if noCvr fails too
                e.currentTarget.src = noCvr;
              }}
            />
            <div className="song-div-text">
              <span>{obj.title}</span>
              <span>{obj.artist}</span>
              <button
                onClick={() => {
                  handleSQL(obj);
                }}
              >
                Show SQL JSON
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

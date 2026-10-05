import { showSQLSong } from "../api/songClient.js";
import { getPlaylists, addSongToPlaylist } from "../api/userClient.js";
import noCvr from "../pics/noCvr.png";
import { useState, useEffect, Text } from "react";
import { BarLoader } from "react-spinners";
import { useUser } from "../components/userContext";

export function SongArr({ searchArr, setPopup }) {
  const [showDropDown, setDropDown] = useState(false);
  const [curSong, setSong] = useState(null);
  const [curPlaylist, setPlaylist] = useState("");
  const { user } = useUser();
  const [playlists, setPlaylists] = useState([]);
  const [addNewPlaylist, setAddNewPlaylist] = useState(false);

  useEffect(() => {
    if (!user) return;
    async function load() {
      const data = await getPlaylists(user.id);
      setPlaylists(Array.isArray(data) ? data : []);
    }
    load();
  }, [user, curPlaylist]);
  const handleSQL = async (song) => {
    try {
      //console.log(song);
      await showSQLSong(song.id);
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleChangeSong = (song) => {
    setSong(song);
    setDropDown(true);
  };

  const handleAddSong = async (song) => {
    try {
      //console.log(song, curPlaylist);
      await addSongToPlaylist({
        userID: user.id,
        playlistID: curPlaylist,
        songID: song.id,
      });
      setDropDown(false);
    } catch (err) {
      console.log(err.message);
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
            </div>
            <div className="song-btn-column">
              <button
                className="song-div-button"
                onClick={() => {
                  handleSQL(obj);
                }}
              >
                Show SQL
              </button>
              <button
                className="song-div-button"
                onClick={() => {
                  handleChangeSong(obj);
                }}
              >
                Add To Playlist
              </button>
              {curSong?.id === obj.id && showDropDown ? (
                <select
                  className="playlist-select"
                  value=""
                  onChange={(e) => {
                    setPlaylist(e.target.value);
                    console.log(JSON.stringify(e.target.value));
                    if (curPlaylist === "-1") {
                      console.log("Adding new playlist");
                      setPopup(true);
                    } else {
                      handleAddSong(curSong);
                    }
                  }}
                >
                  <option value="" disabled>
                    Select a playlist
                  </option>
                  {playlists.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                  <option value="-1">+ Add New Playlist</option>
                </select>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

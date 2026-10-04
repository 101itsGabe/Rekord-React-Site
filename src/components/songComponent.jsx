import { showSQLSong } from "../api/songClient.js";
import { getPlaylists } from "../api/userClient.js";
import noCvr from "../pics/noCvr.png";
import { useState, useEffect } from "react";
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
  }, [user]);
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

  const handleAddSong = (song) => {
    setDropDown(false);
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
                <div>
                  <select
                    className="playlist-select"
                    value=""
                    onChange={(e) => {
                      setPlaylist(e.target.value);
                      if (curPlaylist === "new-playlist") {
                        //console.log("Adding");
                        setPopup(true);
                      } else {
                        handleAddSong(obj);
                      }
                    }}
                  >
                    <option value="" disabled>
                      Select a playlist
                    </option>
                    {playlists.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                    <option value="new-playlist">+ Add New Playlist</option>
                  </select>
                </div>
              ) : null}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

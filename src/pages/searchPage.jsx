import { useState, useEffect, Text } from "react";
import {
  getArtist,
  getSong,
  showSongs,
  showSongCount,
  showAllArtists,
} from "../api/songClient";
import * as Spinners from "react-spinners";
import "../main.css";
import pic from "../pics/profilePic.jpeg";
import { SongArr } from "../components/songComponent.jsx";
import { ArtistArr } from "../components/artistComponent.jsx";
import { PlaylistDialog } from "../components/addPlaylistComponent.jsx";
import { useUser } from "../components/userContext";
import { Route, Routes, useNavigate } from "react-router-dom";
import { UserPage } from "./userPage";

export function SearchPage() {
  const navigate = useNavigate();
  const [searchSongStr, setSongSearch] = useState("");
  const [searchArtistStr, setArtistSearch] = useState("");
  const [searchArr, setArr] = useState([]);
  const [error, setErr] = useState("");
  const [pageNum, setPage] = useState(0);
  const [loading, setLoading] = useState(false);
  const [searchType, setType] = useState("song");
  const [showPopup, setPopup] = useState(false);
  const { user } = useUser();

  useEffect(() => {
    if (!user) {
      throw new Error("User is null");
    }
  });
  const handleSongCount = async () => {
    try {
      await showSongCount();
    } catch (err) {
      console.error(err.message);
    }
  };
  const handleShowArtists = async () => {
    try {
      await showAllArtists();
    } catch (err) {
      console.log(err.message);
    }
  };
  const handleShowSong = async () => {
    try {
      await showSongs();
    } catch (err) {
      console.error(err.message);
    }
  };
  //Need to handle type from html
  const handleSong = async () => {
    try {
      setLoading(true);
      setPage(0);
      let data;
      if (searchType === "song") {
        data = await getSong(searchSongStr, searchArtistStr, 0);
      } else if (searchType === "artist") {
        data = await getArtist(searchStr, 0);
      }
      //console.log(data);
      setArr(data);
      setLoading(false);
    } catch (err) {
      console.error(err.message);
      setErr("ERROR: " + err.message);
    }
  };

  const handlePage = async (pageTurn) => {
    let newNum = 0;
    if (pageTurn) {
      newNum = pageNum + 1;
    } else if (!pageTurn && pageNum >= 1) {
      newNum = pageNum - 1;
    }
    setPage(newNum);
    try {
      let data;
      if (searchType === "song") {
        data = await getSong(searchStr, newNum);
      } else if (searchType === "artist") {
        data = await getArtist(searchStr, newNum);
      }
      setArr(data);
    } catch (err) {
      console.log(err.message);
    }
  };

  const goToUser = () => {
    navigate(`/user/${user.id}`);
  };

  return (
    <div className="App">
      <header className="App-header">
        <text>Rekord</text>
        <div>
          <text>{user.username}</text>
          <div className="profilePicWrapper">
            <button onClick={goToUser} style={{ borderRadius: "50%" }}>
              <img
                className="profilePic"
                src={user.pic_url || pic}
                alt="Profile"
              />
            </button>
          </div>
        </div>
        <div
          style={{ display: "flex", gap: 8, width: "90vw", borderRadius: 30 }}
        >
          <input
            className="searchBar"
            value={searchSongStr}
            placeholder="Search a song..."
            onChange={(e) => setSongSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSong()}
          />
          <input
            className="artist-search-bar"
            value={searchArtistStr}
            placeholder="Enter artist..."
            onChange={(e) => setArtistSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSong()}
          />
          <button
            type="button"
            onClick={() => {
              handleSong();
            }}
            style={{
              borderRadius: 30,
            }}
          >
            Search 🔎
          </button>
        </div>
        <button onClick={handleShowSong}>Show Songs</button>
        <button onClick={handleSongCount}>Show Song Count</button>
        <button onClick={handleShowArtists}>Show Artists</button>
        {loading ? (
          <div>
            <Spinners.BounceLoader color="#707ba6" size={60} padding={20} />
          </div>
        ) : searchArr.length > 0 ? (
          <SongArr searchArr={searchArr} setPopup={setPopup} />
        ) : (
          <div>
            <span>No song found</span>
            <button>Add it here!</button>
          </div>
        )}
        {showPopup ? (
          <PlaylistDialog
            user={user}
            onClose={() => {
              setPopup(false);
            }}
          />
        ) : null}
        {searchArr.length <= 0 ? null : (
          <div style={{ paddingBottom: 30 }}>
            <button onClick={() => handlePage(false)} disabled={pageNum === 0}>
              Back
            </button>
            <text style={{ padding: 5 }}>{pageNum}</text>
            <button onClick={() => handlePage(true)}>Next</button>
          </div>
        )}
      </header>
    </div>
  );
}

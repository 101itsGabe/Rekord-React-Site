import { useUser } from "../components/userContext";
import profile from "../pics/profile.png";
import { useEffect, useState, Text } from "react";
import { getPlaylists } from "../api/userClient";
import { PlaylistList } from "../components/playlistListComponent.jsx";
import { PlaylistDialog } from "../components/addPlaylistComponent";

export function UserPage({}) {
  const { user } = useUser();
  const [playlists, setPlaylists] = useState([]);
  const [showPopup, setPopup] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let ran = false;
    if (!ran) {
      async function run() {
        try {
          const arr = await getPlaylists(user.id);
          setPlaylists(arr);
        } catch (err) {
          console.log(err.message);
        }
      }
      run();
      ran = true;
    }
  }, []);

  return (
    <div className="user-page-background">
      <div className="user-top-row ">
        <text className="user-main-text">{user.username}</text>
        <img
          className="user-profile"
          src={user.pic_url || profile}
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="user-tabs">
        <span onClick={() => setPage(1)}>Reviews</span>
        <span onClick={() => setPage(2)}>Playlists</span>
        <span>THe Friends we made along the way</span>
        <span>Tab 4</span>
      </div>
      <button
        onClick={() => {
          setPopup(true);
        }}
      >
        Add Playlist +
      </button>
      <PlaylistList playlists={playlists} />
      {showPopup ? (
        <PlaylistDialog
          user={user}
          onClose={async () => {
            setPopup(false);
            setPlaylists(await getPlaylists(user.id));
          }}
        />
      ) : null}
    </div>
  );
}

import { useUser } from "../components/userContext";
import profile from "../pics/profile.png";
import { useEffect, useState, Text } from "react";
import { getPlaylists } from "../api/userClient";
import { PlaylistList } from "../components/playlistListComponent.jsx";

export function UserPage({}) {
  const { user } = useUser();
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    async function run() {
      try {
        const arr = await getPlaylists(user.id);
        setPlaylists(arr);
      } catch (err) {
        console.log(err.message);
      }
    }
    run();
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
      <PlaylistList playlists={playlists} />
    </div>
  );
}

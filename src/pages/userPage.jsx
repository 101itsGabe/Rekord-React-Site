import { useUser } from "../components/userContext";
import profile from "../pics/profile.png";
import { useEffect, useState } from "react";
import { getPlaylists } from "../api/userClient";

export function UserPage({}) {
  const { user } = useUser();
  const [playlists, setPlaylists] = useState([]);

  useEffect(() => {
    async function run() {
      try {
        console.log(user.id);
        const arr = await getPlaylists(user.id);
        console.log(arr);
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
      <ul className="song-list">
        {playlists.map((obj) => (
          <li key={obj.id}>
            <text>{obj.name}</text>
          </li>
        ))}
      </ul>
    </div>
  );
}

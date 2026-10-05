import { getPlaylist, getPlaylistSongs } from "../api/userClient";
import { useState, useEffect, Text } from "react";
import { useParams } from "react-router-dom";
import { useUser } from "../components/userContext";

export function PlaylistPage() {
  const [songs, setSongs] = useState([]);
  const [playlist, setPlaylist] = useState(null);
  const params = useParams();
  const { user } = useUser();
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const curPlaylist = await getPlaylist(params.userId, params.playlistId);
        const s = await getPlaylistSongs(curPlaylist.id);
        //console.log(curPlaylist);
        console.log(s);
        if (!cancelled) {
          setPlaylist(curPlaylist);
          setSongs(s);
        }
      } catch (err) {
        console.log(err.message);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [params]);
  return (
    <div>
      <text>Playlist Name: {playlist?.name ?? ""}</text>
    </div>
  );
}
/*
      <div>
        <text>{playlist.name}</text>
        <ul>
          {songs.map((obj) => {
            <li key={obj.id}>
              <text>{obj.title}</text>
            </li>;
          })}
        </ul>
      </div>
*/

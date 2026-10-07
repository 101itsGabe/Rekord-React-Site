import {
  getPlaylist,
  getPlaylistSongs,
  uploadPlaylistCover,
} from "../api/userClient";
import { useState, useEffect, Text } from "react";
import { useParams } from "react-router-dom";
import { useUser } from "../components/userContext";
import noCvr from "../pics/noCvr.png";

export function PlaylistPage() {
  const [songs, setSongs] = useState(null);
  const [playlist, setPlaylist] = useState(null);
  const [selectedFile, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const params = useParams();
  const { user } = useUser();

  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const curPlaylist = await getPlaylist(params.userId, params.playlistId);
        const s = await getPlaylistSongs(curPlaylist.id);
        console.log(s);
        if (!cancelled) {
          setPlaylist(curPlaylist);
          if (Array.isArray(s)) setSongs(s);
        }
      } catch (err) {
        console.log(err.message);
      }
    };
    load();

    if (!selectedFile) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(selectedFile);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [params, selectedFile]);

  const onFileUpload = async () => {
    if (!selectedFile) return;
    try {
      const res = await uploadPlaylistCover(user.id, playlist.id, selectedFile);
      setPlaylist((p) => ({ ...p, cover_url: res.cover_url }));
      setFile(null);
    } catch (err) {
      console.log(err.message);
    }
  };
  return (
    <div>
      <div>
        {playlist !== null && songs !== null ? (
          <div>
            <div style={{ display: "flex", direction: "row", padding: 10 }}>
              <img
                style={{
                  width: 150,
                  height: 150,
                  padding: 10,
                  borderRadius: 15,
                }}
                src={playlist.cover_url || noCvr}
              />
              <span style={{ fontSize: 24, paddingTop: 50 }}>
                {playlist.name}
              </span>
              <input
                type="file"
                name="cover-img"
                onChange={(e) => {
                  setFile(e.target.files[0] ?? null);
                }}
              ></input>
              <div style={{ display: "flex", direction: "column" }}>
                {selectedFile ? (
                  <img
                    src={preview}
                    style={{ width: 210, height: 250, borderRadius: 15 }}
                  />
                ) : (
                  <></>
                )}
                <button onClick={onFileUpload}>Upload IMG</button>
              </div>
            </div>
            <ul>
              {songs.map((obj) => (
                <li key={obj.id} style={{ padding: 5 }}>
                  <button style={{ borderRadius: 15 }}>
                    <img
                      style={{
                        width: 75,
                        height: 75,
                        padding: 3,
                        borderRadius: 15,
                      }}
                      src={obj.cover_url || noCvr}
                      alt={obj.title}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null; // avoid an infinite loop
                        e.currentTarget.src = noCvr;
                      }}
                    />
                    <span style={{ color: "black", paddingLeft: 5 }}>
                      {obj.title}
                    </span>
                    <span
                      style={{
                        color: "black",
                        paddingLeft: 30,
                        paddingRight: 5,
                      }}
                    >
                      {obj.artist_name}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <text>nada</text>
        )}
      </div>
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

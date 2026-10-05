import { useEffect, useRef, useState } from "react";
import { addPlaylist } from "../api/userClient";

export function PlaylistDialog({ song, user, onClose }) {
  const ref = useRef(null);
  const [playlistName, setName] = useState("");

  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const handeAddPlaylist = async () => {
    //userID, name, song = null
    try {
      await addPlaylist(user.id, playlistName);
      onClose();
    } catch (err) {
      console.log(err.message);
    }
  };
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="playlist-dialog"
    >
      <input
        type="text"
        placeholder="Playlist name..."
        value={playlistName}
        className="playlist-text"
        onChange={(e) => {
          setName(e.target.value);
        }}
        autoFocus
        required
      ></input>
      <div>
        <button className="playlist-add-btn" onClick={handeAddPlaylist}>
          {" "}
          + Add Playlist
        </button>
        <button className="playlist-cancel-btn" onClick={onClose}>
          Cancel
        </button>
      </div>
    </dialog>
  );
}

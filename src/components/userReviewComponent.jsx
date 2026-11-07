import { useState, useEffect } from "react";
import { getSongByID } from "../api/songClient";
import { FaStar } from "react-icons/fa";
import noCvr from "../pics/noCvr.png";
import * as Spinners from "react-spinners";
import { useNavigate } from "react-router-dom";

export function UserReviews({ reviews }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const nav = useNavigate();
  useEffect(() => {
    const run = async () => {
      const res = await Promise.all(
        reviews.map((obj) => getSongByID(obj.song_id)),
      );
      console.log(res);
      setSongs(res);
      setLoading(false);
    };
    run();
  }, []);

  const handleSongPage = (songID) => {
    nav(`/song/${songID}`);
  };
  return (
    <div>
      {loading ? (
        <Spinners.BounceLoader color="#707ba6" size={60} padding={20} />
      ) : (
        <ul>
          {reviews.map((obj) => {
            const curSong = songs.find((song) => song.id === obj.song_id);
            return (
              <li key={obj.id} onClick={() => handleSongPage(obj.song_id)}>
                <div className="user-review">
                  <img src={curSong.cover_url || noCvr} />
                  <div className="user-review-info">
                    <span className="user-review-song-title">
                      {obj.song_name}
                    </span>
                    <div className="user-stars">
                      {[...Array(5)].map((star, index) => {
                        return (
                          <FaStar
                            color={
                              obj.rating >= index + 1 ? "42a5f5" : "#757575"
                            }
                            style={{ width: 20, height: 20 }}
                          />
                        );
                      })}
                    </div>
                    <span className="user-reivew-text">{obj.review}</span>
                  </div>
                  <span className="user-review-date">
                    {new Date(obj.created_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

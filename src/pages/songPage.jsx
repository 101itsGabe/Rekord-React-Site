import { useState, useEffect } from "react";
import { getSongByID } from "../api/songClient";
import { getReview } from "../api/userClient";
import { useParams } from "react-router-dom";
import { useUser } from "../components/userContext";
import { ReviewDialog } from "../components/addReviewComponent";
import { FaSadCry, FaStar } from "react-icons/fa";
import { green, grey } from "@mui/material/colors";
export function SongPage() {
  const [song, setSong] = useState(null);
  const { user } = useUser();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState(null);
  const [showDialog, setDialog] = useState(false);
  const [didReview, setDidReview] = useState(false);
  const [userRating, setRating] = useState(0);
  useEffect(() => {
    const load = async () => {
      if (!song) {
        const songID = params.id;
        const curSong = await getSongByID(songID);
        setSong(curSong);
      }
      if (song && loading) {
        const curReview = await getReview(song.id, user.id);
        if (curReview != null) {
          setDidReview(true);
          setRating(curReview.rating);
        }
        //setRating(curReview.rating);
        setLoading(false);
      }
    };
    load();
  });
  return (
    <div>
      {song ? (
        <div className="song-page">
          <img src={song.cover_url} />
          <span>{song.title}</span>
          <span>{song.album}</span>
          <span>{song.artist_name}</span>
          <span>
            {new Date(song.release_date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          {didReview ? (
            <div>
              {[...Array(5)].map((star, index) => {
                return (
                  <FaStar
                    color={userRating >= index + 1 ? "42a5f5" : grey}
                    style={{ width: 20, height: 20 }}
                  />
                );
              })}
            </div>
          ) : null}
          {review ? (
            <span>{review.text}</span>
          ) : (
            <button
              onClick={() => {
                setDialog(true);
              }}
            >
              Review Or Log
            </button>
          )}
        </div>
      ) : (
        <span>Nada big dawg</span>
      )}
      {showDialog ? (
        <div>
          <ReviewDialog
            song={song}
            user={user}
            onClose={async () => {
              setDialog(false);
              setDidReview(true);
              let curReview = await getReview(song.id, user.id);
              console.log(curReview);
              setRating(curReview.rating);
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

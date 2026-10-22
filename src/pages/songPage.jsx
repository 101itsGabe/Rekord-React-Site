import { useState, useEffect } from "react";
import { getSongByID } from "../api/songClient";
import { getReview } from "../api/userClient";
import { useParams } from "react-router-dom";
import { useUser } from "../components/userContext";
import { ReviewDialog } from "../components/addReviewComponent";
export function SongPage() {
  const [song, setSong] = useState(null);
  const { user } = useUser();
  const params = useParams();
  const [loading, setLoading] = useState(true);
  const [review, setReview] = useState(null);
  const [showDialog, setDialog] = useState(false);
  useEffect(() => {
    const load = async () => {
      if (!song) {
        const songID = params.id;
        const res = await getSongByID(songID);
        setSong(res);
      }
      if (song && loading) {
        const curReview = await getReview(song.id, user.id);
        setReview(curReview);
        setLoading(false);
      }
    };
    load();
  });
  return (
    <div>
      {song ? (
        <div>
          <img src={song.cover_url} />
          <span>{song.title}</span>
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
            onClose={() => {
              setDialog(false);
            }}
          />
        </div>
      ) : null}
    </div>
  );
}

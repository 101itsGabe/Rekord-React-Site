import { width } from "@mui/system";
import { useEffect, useRef, useState } from "react";
import { FaSadCry, FaStar } from "react-icons/fa";
import { addReview } from "../api/userClient";

export function ReviewDialog({ song, user, onClose }) {
  const ref = useRef(null);
  const [rating, setRating] = useState(null);
  const [curStar, setStar] = useState(0);
  const [review, setreview] = useState("");

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  const handleAddReview = () => {
    console.log(song);
    addReview(user.id, song.id, song.title, song.artist_name, rating, review);
    onClose();
  };
  <dialog
    ref={ref}
    onClose={onClose}
    onClick={(e) => {
      e.target === ref.current && onClose();
    }}
    className="review-dialog"
  ></dialog>;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        e.target === ref.current && onClose();
      }}
    >
      <div>
        <textarea
          value={review}
          onChange={(e) => {
            setreview(e.target.value);
          }}
          style={{ width: 250, height: 250 }}
        ></textarea>
        <div>
          {[...Array(5)].map((star, index) => {
            const filled = index + 1 <= (rating || curStar);
            return (
              <FaStar
                key={index}
                className="review-star"
                color={filled ? "#21a2ca" : "lightgray"}
                onClick={() => {
                  setRating(index + 1);
                }}
                onMouseEnter={() => {
                  !rating && setStar(index + 1);
                }}
                onMouseLeave={() => {
                  setStar(0);
                }}
              />
            );
          })}
          <button onClick={handleAddReview}>Submit</button>
        </div>
      </div>
    </dialog>
  );
}

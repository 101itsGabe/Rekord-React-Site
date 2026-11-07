import { useUser } from "../components/userContext";
import profile from "../pics/profile.png";
import { useEffect, useState, Text } from "react";
import { getPlaylists, getAllUserReviews } from "../api/userClient";
import { getSong } from "../api/songClient";
import { PlaylistList } from "../components/playlistListComponent.jsx";
import { PlaylistDialog } from "../components/addPlaylistComponent";
import { UserReviews } from "../components/userReviewComponent";

export function UserPage({}) {
  const { user } = useUser();
  const [playlists, setPlaylists] = useState([]);
  const [showPopup, setPopup] = useState(false);
  const [page, setPage] = useState(1);
  const [reviews, setReviews] = useState(null);

  useEffect(() => {
    let ran = false;
    if (!ran) {
      async function run() {
        try {
          const arr = await getPlaylists(user.id);
          const reviewsArr = await getAllUserReviews(user.id);
          console.log(reviewsArr);
          setReviews(reviewsArr);
          setPlaylists(arr);
        } catch (err) {
          console.log(err.message);
        }
      }
      run();
      ran = true;
    }
  }, []);

  const renderTab = () => {
    switch (page) {
      case 1:
        return (
          <div>
            <span style={{ color: "white" }}>Recent Reviews</span>
            <span style={{ color: "white" }}>Songs</span>
            <span style={{ color: "white" }}>Albums</span>
            {reviews === null || reviews.length <= 0 ? (
              <div>
                <span>Review a song!</span>
              </div>
            ) : (
              <UserReviews reviews={reviews} />
            )}
          </div>
        );
      case 2:
        return (
          <button
            onClick={() => {
              setPopup(true);
            }}
          >
            Add Playlist +
          </button>
        );

      case 3:
        return <span style={{ color: "white" }}>Hello</span>;
    }
  };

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
        <button
          onClick={() => {
            console.log(reviews);
            setPage(1);
          }}
        >
          Reviews
        </button>
        <button
          onClick={() => {
            setPage(2);
          }}
        >
          Playlists
        </button>
        <button
          onClick={() => {
            setPage(3);
          }}
        >
          The Friends we made along the way
        </button>
        <span>Tab 4</span>
      </div>
      <div>{renderTab()}</div>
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

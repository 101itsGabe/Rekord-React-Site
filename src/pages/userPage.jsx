import { useUser } from "../components/userContext";
import profile from "../pics/profile.png";
import { useEffect } from "react";

export function UserPage({}) {
  const { user } = useUser();

  useEffect(() => {
    console.log(user);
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
    </div>
  );
}

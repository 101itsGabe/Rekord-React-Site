import { useUser } from "../components/userContext";
import profile from "../pics/profile.png";

export function UserPage({}) {
  const { user } = useUser();
  return (
    <div className="user-page-background">
      <div className="user-top-row ">
        <text className="user-main-text">{user.username}</text>
        <img className="user-profile" src={profile} />
      </div>
    </div>
  );
}

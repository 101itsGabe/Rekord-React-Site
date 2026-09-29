import { useUser } from "../components/userContext";

export function UserPage({}) {
  const { user } = useUser();
  return (
    <div>
      <text>{user.username}</text>
    </div>
  );
}

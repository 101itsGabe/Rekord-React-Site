import { createUser } from "../models/users";

export function LogIn() {
  function handleSignUp() {
    createUser("manngabe@gmail.com", "Gabe", "urMom");
  }
  return (
    <div>
      <button onClick={handleSignUp}>Sign Up</button>
      <button>Log In</button>
    </div>
  );
}

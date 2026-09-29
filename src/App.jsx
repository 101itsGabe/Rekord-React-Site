import "./App.css";
import { useState } from "react";
import { SearchPage } from "./pages/searchPage";
import { LogIn } from "./pages/logInPage";
import { UserPage } from "./pages/userPage";
import { SignUp } from "./pages/signUpPage";

function App() {
  const [curPage, setPage] = useState(1);

  if (curPage === 0) return <SearchPage setJSX={setPage} />;
  else if (curPage === 1) return <LogIn setPage={setPage} />;
  else if (curPage === 2) return <UserPage />;
  else if (curPage === 3) return <SignUp setPage={setPage} />;
}

export default App;

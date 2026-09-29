import "./App.css";
import { useState } from "react";
import { SearchPage } from "./pages/searchPage";
import { LogIn } from "./pages/logInPage";
import { UserPage } from "./pages/userPage";

function App() {
  const [curPage, setPage] = useState(1);

  if (curPage === 0) return <SearchPage />;
  else if (curPage === 1) return <LogIn setPage={setPage} />;
  else if (curPage === 2) return <UserPage />;
}

export default App;

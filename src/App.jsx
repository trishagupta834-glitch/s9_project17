import { useState } from "react";
import "./App.css";
import Login from "./assets/components/Login";
import Dashboard from "./assets/components/Dashboard";
import ErrorPage from "./assets/components/ErrorPage";

function App() {
  const [page, setPage] = useState("login");

  const handleLoginResult = (isSuccess) => {
    setPage(isSuccess ? "dashboard" : "error");
  };

  return (
    <>
      {page === "login" && <Login onLoginResult={handleLoginResult} />}
      {page === "dashboard" && <Dashboard />}
      {page === "error" && <ErrorPage />}
    </>
  );
}

export default App;

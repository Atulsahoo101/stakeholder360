import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import { ErrorBoundary } from "./ErrorBoundary";


function Root() {
  // const [loggedIn, setLoggedIn] = useState(
  //   !!localStorage.getItem("authToken")
  // );
<App />
  // return true ? (
    
  // ) : (
  //   <Login onLogin={() => setLoggedIn(true)} />
  // );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);

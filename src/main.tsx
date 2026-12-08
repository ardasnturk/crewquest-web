import React from "react";
import ReactDOM from "react-dom/client";
import App, { type Page } from "./App";
import "./index.css";

// Each HTML entry (index, privacy, terms, support, join, 404) names its page on <body data-page>.
// GitHub Pages serves 404.html for /join/<CODE>, so the path decides there, whatever the entry says.
const page: Page = window.location.pathname.startsWith("/join") ? "join" : ((document.body.dataset.page ?? "home") as Page);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App page={page} />
  </React.StrictMode>
);

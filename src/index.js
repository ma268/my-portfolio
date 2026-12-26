import React from "react";
import ReactDOM from "react-dom";
import "./index.css";
import App from "./App";
import "./analytics";
import reportWebVitals from "./reportWebVitals";

const root = document.getElementById("root");
// Production HTML is prerendered by scripts/prerender.js; the dev server's isn't.
const render = root.hasChildNodes() ? ReactDOM.hydrate : ReactDOM.render;

render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  root
);

reportWebVitals();

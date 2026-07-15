import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CompareProvider } from "./context/CompareContext";
import { SavedProvider } from "./context/SavedContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <SavedProvider>
        <CompareProvider>
          <App />
        </CompareProvider>
      </SavedProvider>
    </BrowserRouter>
  </React.StrictMode>
);

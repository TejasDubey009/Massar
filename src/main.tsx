import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { CompareProvider } from "./context/CompareContext";
import { SavedProvider } from "./context/SavedContext";
import { LanguageProvider } from "./context/LanguageContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <SavedProvider>
          <CompareProvider>
            <App />
          </CompareProvider>
        </SavedProvider>
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
);

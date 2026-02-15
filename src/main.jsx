import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";
import { FavouritesProvider } from "./context/FavouritesContext.jsx";
import { AudioProvider } from "./context/AudioContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AudioProvider>
          <FavouritesProvider>
            <App />
          </FavouritesProvider>
        </AudioProvider>
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);

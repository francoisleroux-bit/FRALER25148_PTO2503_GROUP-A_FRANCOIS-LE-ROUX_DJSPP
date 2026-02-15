import { Routes, Route } from "react-router-dom";
import Header from "./components/UI/Header.jsx";
import GlobalPlayer from "./components/UI/GlobalPlayer.jsx";

import HomePage from "./pages/HomePage.jsx";
import ShowDetailPage from "./pages/ShowDetailPage.jsx";
import FavouritesPage from "./pages/FavouritesPage.jsx";

export default function App() {
  return (
    <div className="ns-app">
      <Header />

      <main className="ns-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/show/:id" element={<ShowDetailPage />} />
          <Route path="/favourites" element={<FavouritesPage />} />
        </Routes>
      </main>

      <GlobalPlayer />
    </div>
  );
}

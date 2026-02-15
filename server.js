import express from "express";
import cors from "cors";

import shows from "./src/data.js";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/shows", (req, res) => {
  res.json(Array.isArray(shows) ? shows : []);
});

app.get("/api/shows/:id", (req, res) => {
  const { id } = req.params;
  const show = (Array.isArray(shows) ? shows : []).find(
    (s) => String(s.id) === String(id)
  );
  if (!show) return res.status(404).json({ message: "Show not found" });
  res.json(show);
});

app.get("/api/shows/:id/seasons", (req, res) => {
  const { id } = req.params;
  const show = (Array.isArray(shows) ? shows : []).find(
    (s) => String(s.id) === String(id)
  );
  if (!show) return res.status(404).json([]);

  const seasons = Array.isArray(show.seasonsList) ? show.seasonsList : [];
  res.json(seasons);
});

app.get("/api/shows/:id/seasons/:seasonNumber/episodes", (req, res) => {
  const { id, seasonNumber } = req.params;
  const show = (Array.isArray(shows) ? shows : []).find(
    (s) => String(s.id) === String(id)
  );
  if (!show) return res.status(404).json([]);

  const seasons = Array.isArray(show.seasonsList) ? show.seasonsList : [];
  const sNo = Number(seasonNumber || 1);

  const picked =
    seasons.find((s) => Number(s.seasonNumber) === sNo) ||
    seasons[sNo - 1] ||
    null;

  const episodes = Array.isArray(picked?.episodes) ? picked.episodes : [];
  res.json(episodes);
});

const PORT = 5050;
app.listen(PORT, () => {
  console.log(`✅ Local API running: http://localhost:5050`);
});

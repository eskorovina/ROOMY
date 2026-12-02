const express = require("express");
const cors = require("cors");
const { placeFurniture } = require("./placementAlgorithm");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

app.get("/", (req, res) => {
  res.send("Roomy backend работает!");
});

app.post("/api/placement", (req, res) => {
  const { room, furniture } = req.body;

  const placements = placeFurniture(room, furniture, room.openings || []);

  res.json({ placements });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
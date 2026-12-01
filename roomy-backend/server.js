const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

app.get("/", (req, res) => {
  res.send("Roomy backend работает!");
});

app.post("/api/placement", (req, res) => {
  const { room, furniture } = req.body;

  console.log("Получена комната:", room);
  console.log("Получена мебель:", furniture);

  // Пока просто ставим всю мебель в один угол — это временная заглушка
  const placements = furniture.map((item, index) => ({
    furniture_id: item.id,
    x: 10,
    y: 10 + index * 50,
    rotation: 0,
  }));

  res.json({ placements });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});
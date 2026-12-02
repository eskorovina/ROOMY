const { placeFurniture } = require("./placementAlgorithm");

function runTest(name, room, furniture) {
  console.log(`\n--- Тест: ${name} ---`);
  const result = placeFurniture(room, furniture, room.openings || []);
  console.log(JSON.stringify(result, null, 2));
}

// Тест 1: маленькая комната, много мебели
runTest(
  "Маленькая комната",
  { width: 200, height: 200, openings: [] },
  [
    { id: "sofa", name: "Диван", width: 150, depth: 80 },
    { id: "table", name: "Стол", width: 100, depth: 60 },
  ]
);

// Тест 2: комната с дверью посередине стены
runTest(
  "Комната с дверью",
  {
    width: 400,
    height: 350,
    openings: [{ type: "door", wall: "bottom", position: 150, width: 80 }],
  },
  [{ id: "sofa", name: "Диван", width: 200, depth: 90 }]
);

// Тест 3: мебель, которая физически не влезет
runTest(
  "Мебель больше комнаты",
  { width: 100, height: 100, openings: [] },
  [{ id: "sofa", name: "Огромный диван", width: 300, depth: 90 }]
);
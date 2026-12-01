import { useState } from "react";

function OpeningForm({ onAdd }) {
  const [type, setType] = useState("door");
  const [wall, setWall] = useState("bottom");
  const [position, setPosition] = useState(0);
  const [width, setWidth] = useState(80);

  const handleAdd = () => {
    onAdd({ type, wall, position, width });
  };

  return (
    <div>
      <h3>Добавить проём</h3>
      <select value={type} onChange={(e) => setType(e.target.value)}>
        <option value="door">Дверь</option>
        <option value="window">Окно</option>
      </select>
      <select value={wall} onChange={(e) => setWall(e.target.value)}>
        <option value="top">Верхняя стена</option>
        <option value="bottom">Нижняя стена</option>
        <option value="left">Левая стена</option>
        <option value="right">Правая стена</option>
      </select>
      <label>Расстояние от угла (см): </label>
      <input type="number" value={position} onChange={(e) => setPosition(Number(e.target.value))} />
      <label>Ширина проёма (см): </label>
      <input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} />
      <button onClick={handleAdd}>Добавить</button>
    </div>
  );
}

export default OpeningForm;
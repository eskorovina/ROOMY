import { useState } from "react";

function RoomForm({ onSubmit }) {
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(350);

  const handleClick = () => {
    onSubmit({ width, height });
  };

  return (
    <div>
      <h2>Параметры комнаты</h2>
      <div>
        <label>Ширина комнаты (см): </label>
        <input
          type="number"
          value={width}
          onChange={(e) => setWidth(Number(e.target.value))}
        />
      </div>
      <div>
        <label>Длина комнаты (см): </label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(Number(e.target.value))}
        />
      </div>
      <button onClick={handleClick}>Далее</button>
    </div>
  );
}

export default RoomForm;
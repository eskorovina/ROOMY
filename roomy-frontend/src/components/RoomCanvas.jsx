import { Stage, Layer, Rect, Line } from "react-konva";

function RoomCanvas({ room, openings }) {
  const maxCanvasSize = 600;
  const scale = maxCanvasSize / Math.max(room.width, room.height);
  const offsetX = 50;
  const offsetY = 50;

  const renderOpening = (opening, index) => {
    const color = opening.type === "door" ? "red" : "blue";
    let points = [];

    if (opening.wall === "top") {
      const x1 = offsetX + opening.position * scale;
      const x2 = offsetX + (opening.position + opening.width) * scale;
      points = [x1, offsetY, x2, offsetY];
    } else if (opening.wall === "bottom") {
      const x1 = offsetX + opening.position * scale;
      const x2 = offsetX + (opening.position + opening.width) * scale;
      const y = offsetY + room.height * scale;
      points = [x1, y, x2, y];
    } else if (opening.wall === "left") {
      const y1 = offsetY + opening.position * scale;
      const y2 = offsetY + (opening.position + opening.width) * scale;
      points = [offsetX, y1, offsetX, y2];
    } else if (opening.wall === "right") {
      const y1 = offsetY + opening.position * scale;
      const y2 = offsetY + (opening.position + opening.width) * scale;
      const x = offsetX + room.width * scale;
      points = [x, y1, x, y2];
    }

    return (
      <Line key={index} points={points} stroke={color} strokeWidth={5} />
    );
  };

  return (
    <Stage width={700} height={700}>
      <Layer>
        <Rect
          x={offsetX}
          y={offsetY}
          width={room.width * scale}
          height={room.height * scale}
          stroke="black"
          strokeWidth={2}
        />
        {openings.map((opening, index) => renderOpening(opening, index))}
      </Layer>
    </Stage>
  );
}

export default RoomCanvas;
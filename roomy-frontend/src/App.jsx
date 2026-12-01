import { useState } from "react";
import RoomForm from "./components/RoomForm";
import RoomCanvas from "./components/RoomCanvas";
import OpeningForm from "./components/OpeningForm";

function App() {
  const [room, setRoom] = useState(null);
  const [openings, setOpenings] = useState([]);

  const handleRoomSubmit = (roomData) => {
    setRoom(roomData);
  };

  const handleAddOpening = (opening) => {
    setOpenings([...openings, opening]);
  };

  return (
    <div>
      <h1>Roomy — MVP</h1>
      {!room && <RoomForm onSubmit={handleRoomSubmit} />}
      {room && (
        <div>
          <RoomCanvas room={room} openings={openings} />
          <OpeningForm onAdd={handleAddOpening} />
        </div>
      )}
    </div>
  );
}

export default App;
const { rectanglesOverlap } = require("./geometry");

function getOpeningZones(room, openings, clearance = 60) {
  // Возвращает зоны, которые нужно оставить свободными перед дверями (проход)
  return openings
    .filter((o) => o.type === "door")
    .map((opening) => {
      if (opening.wall === "bottom") {
        return {
          x: opening.position,
          y: room.height - clearance,
          width: opening.width,
          height: clearance,
        };
      }
      if (opening.wall === "top") {
        return { x: opening.position, y: 0, width: opening.width, height: clearance };
      }
      if (opening.wall === "left") {
        return { x: 0, y: opening.position, width: clearance, height: opening.width };
      }
      if (opening.wall === "right") {
        return {
          x: room.width - clearance,
          y: opening.position,
          width: clearance,
          height: opening.width,
        };
      }
    });
}

function placeFurniture(room, furniture, openings = []) {
  const placed = [];
  const forbiddenZones = getOpeningZones(room, openings);

  const step = 10; // шаг сетки поиска места, в см

  for (const item of furniture) {
    let foundSpot = null;

    for (let y = 0; y <= room.height - item.depth && !foundSpot; y += step) {
      for (let x = 0; x <= room.width - item.width && !foundSpot; x += step) {
        const candidateRect = { x, y, width: item.width, height: item.depth };

        const collidesWithFurniture = placed.some((p) =>
          rectanglesOverlap(candidateRect, {
            x: p.x,
            y: p.y,
            width: p.width,
            height: p.depth,
          })
        );

        const collidesWithOpening = forbiddenZones.some((zone) =>
          rectanglesOverlap(candidateRect, zone)
        );

        if (!collidesWithFurniture && !collidesWithOpening) {
          foundSpot = { x, y };
        }
      }
    }

    if (foundSpot) {
      placed.push({
        furniture_id: item.id,
        width: item.width,
        depth: item.depth,
        x: foundSpot.x,
        y: foundSpot.y,
        rotation: 0,
      });
    } else {
      console.log(`Не удалось найти место для: ${item.name}`);
    }
  }

  return placed;
}

module.exports = { placeFurniture };
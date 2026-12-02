function rectanglesOverlap(rectA, rectB) {
  const noOverlap =
    rectA.x + rectA.width <= rectB.x ||
    rectB.x + rectB.width <= rectA.x ||
    rectA.y + rectA.height <= rectB.y ||
    rectB.y + rectB.height <= rectA.y;

  return !noOverlap;
}

module.exports = { rectanglesOverlap };
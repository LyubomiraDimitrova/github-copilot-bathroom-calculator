const WASTE_ALLOWANCE = 0.1;

export function calculateFloorTiles(floorWidth, floorLength, tileWidth, tileLength) {
  const floorArea = floorWidth * floorLength;
  const tileArea = tileWidth * tileLength;
  if (tileArea <= 0) return 0;
  const rawCount = floorArea / tileArea;
  return Math.ceil(rawCount * (1 + WASTE_ALLOWANCE));
}

export function calculateWallTiles(floorWidth, floorLength, wallHeight, tileWidth, tileHeight, doorWidth, doorHeight) {
  const perimeter = 2 * (floorWidth + floorLength);
  const wallArea = Math.max(perimeter * wallHeight - doorWidth * doorHeight, 0);
  const tileArea = tileWidth * tileHeight;
  if (tileArea <= 0) return 0;
  const rawCount = wallArea / tileArea;
  return Math.ceil(rawCount * (1 + WASTE_ALLOWANCE));
}

export function formatNumber(value) {
  return Number.isFinite(value) ? value.toLocaleString() : "—";
}

export { WASTE_ALLOWANCE };

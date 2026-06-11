import { calculateFloorTiles, calculateWallTiles, formatNumber, WASTE_ALLOWANCE } from "./calculator.js";
import { renderBathroom } from "./visualizer.js";

const form = document.getElementById("tile-form");
const resultsContainer = document.getElementById("results");
const canvas = document.getElementById("bathroom-canvas");

function getInputValue(id) {
  const input = document.getElementById(id);
  return parseFloat(input.value) || 0;
}

function updateVisualization(model) {
  renderBathroom(canvas, model);
}

function writeResults(floorCount, wallCount) {
  resultsContainer.innerHTML = `
    <div class="result-item">
      <p class="result-label">Floor tiles</p>
      <p class="result-value">${formatNumber(floorCount)}</p>
    </div>
    <div class="result-item">
      <p class="result-label">Wall tiles</p>
      <p class="result-value">${formatNumber(wallCount)}</p>
    </div>
    <div class="result-item">
      <p class="result-label">Waste allowance</p>
      <p class="result-value">${Math.round(WASTE_ALLOWANCE * 100)}%</p>
    </div>
  `;
}

function handleSubmit(event) {
  event.preventDefault();

  const model = {
    floorWidth: getInputValue("floor-width"),
    floorLength: getInputValue("floor-length"),
    floorTileWidth: getInputValue("floor-tile-width"),
    floorTileLength: getInputValue("floor-tile-length"),
    wallHeight: getInputValue("wall-height"),
    wallTileWidth: getInputValue("wall-tile-width"),
    wallTileHeight: getInputValue("wall-tile-height"),
    doorWidth: getInputValue("door-width"),
    doorHeight: getInputValue("door-height"),
  };

  if (Object.values(model).some((value) => value <= 0)) {
    alert("Please enter valid positive millimeter values for all fields.");
    return;
  }

  const floorTiles = calculateFloorTiles(model.floorWidth, model.floorLength, model.floorTileWidth, model.floorTileLength);
  const wallTiles = calculateWallTiles(model.floorWidth, model.floorLength, model.wallHeight, model.wallTileWidth, model.wallTileHeight, model.doorWidth, model.doorHeight);

  writeResults(floorTiles, wallTiles);
  updateVisualization(model);
}

form.addEventListener("submit", handleSubmit);
window.addEventListener("load", () => handleSubmit(new Event("submit", { cancelable: true, bubbles: true })));

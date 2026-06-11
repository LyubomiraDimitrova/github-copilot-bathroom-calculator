const WALL_COLOR = "rgba(255,255,255,0.08)";
const TILE_LINE = "rgba(96, 165, 250, 0.22)";
const OUTLINE = "rgba(96, 165, 250, 0.82)";
const DOOR_COLOR = "rgba(56, 189, 248, 0.28)";
const LABEL_COLOR = "#cbd5e1";

function clearCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#020617";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawRect(ctx, x, y, w, h, fill, stroke) {
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function drawGrid(ctx, rect, tileW, tileH, scaleX, scaleY) {
  const tilePxW = Math.max(tileW * scaleX, 1.5);
  const tilePxH = Math.max(tileH * scaleY, 1.5);
  ctx.strokeStyle = TILE_LINE;
  ctx.lineWidth = 1;

  for (let x = rect.x; x <= rect.x + rect.width + 0.5; x += tilePxW) {
    ctx.beginPath();
    ctx.moveTo(x, rect.y);
    ctx.lineTo(x, rect.y + rect.height);
    ctx.stroke();
  }

  for (let y = rect.y; y <= rect.y + rect.height + 0.5; y += tilePxH) {
    ctx.beginPath();
    ctx.moveTo(rect.x, y);
    ctx.lineTo(rect.x + rect.width, y);
    ctx.stroke();
  }
}

function drawLabel(ctx, text, x, y, align = "center") {
  ctx.fillStyle = LABEL_COLOR;
  ctx.font = "bold 14px Inter, system-ui, sans-serif";
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}

function drawDoor(ctx, rect, doorWidth, doorHeight, scaleX, scaleY) {
  const doorPxW = doorWidth * scaleX;
  const doorPxH = doorHeight * scaleY;
  const x = rect.x + (rect.width - doorPxW) / 2;
  const y = rect.y + rect.height - doorPxH;
  ctx.fillStyle = DOOR_COLOR;
  ctx.fillRect(x, y, doorPxW, doorPxH);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, doorPxW, doorPxH);
}

export function renderBathroom(canvas, model) {
  clearCanvas(canvas);
  const ctx = canvas.getContext("2d");
  const { floorWidth, floorLength, wallHeight, floorTileWidth, floorTileLength, wallTileWidth, wallTileHeight, doorWidth, doorHeight } = model;

  const padding = 40;
  const availableWidth = canvas.width - padding * 2;
  const availableHeight = canvas.height - padding * 2;

  const scale = Math.min(availableWidth / (floorWidth + 600), availableHeight / (floorLength + wallHeight + 260), 0.18);
  const wallScale = Math.min(availableHeight / (wallHeight + 200), 0.14);

  const floorPxW = floorWidth * scale;
  const floorPxH = floorLength * scale;
  const floorX = padding + 60;
  const floorY = padding + 180;
  const floorRect = { x: floorX, y: floorY, width: floorPxW, height: floorPxH };

  drawRect(ctx, floorRect.x, floorRect.y, floorRect.width, floorRect.height, "rgba(96, 165, 250, 0.06)", OUTLINE);
  drawGrid(ctx, floorRect, floorTileWidth, floorTileLength, scale, scale);
  drawLabel(ctx, "Floor plan", floorRect.x + floorRect.width / 2, floorRect.y - 18);

  const wallY = floorY - 120;

  const backWallRect = {
    x: floorX,
    y: wallY,
    width: floorPxW,
    height: wallHeight * wallScale,
  };
  drawRect(ctx, backWallRect.x, backWallRect.y, backWallRect.width, backWallRect.height, WALL_COLOR, OUTLINE);
  drawGrid(ctx, backWallRect, wallTileWidth, wallTileHeight, scale, wallScale);
  drawLabel(ctx, "Back wall", backWallRect.x + backWallRect.width / 2, backWallRect.y - 18);

  const frontWallRect = {
    x: floorX,
    y: floorRect.y + floorRect.height + 40,
    width: floorPxW,
    height: wallHeight * wallScale,
  };
  drawRect(ctx, frontWallRect.x, frontWallRect.y, frontWallRect.width, frontWallRect.height, WALL_COLOR, OUTLINE);
  drawGrid(ctx, frontWallRect, wallTileWidth, wallTileHeight, scale, wallScale);
  drawDoor(ctx, frontWallRect, doorWidth, doorHeight, scale, wallScale);
  drawLabel(ctx, "Front wall with door", frontWallRect.x + frontWallRect.width / 2, frontWallRect.y + frontWallRect.height + 18);

  const leftWallRect = {
    x: floorX - floorPxH - 40,
    y: floorY,
    width: floorPxH,
    height: wallHeight * wallScale,
  };
  drawRect(ctx, leftWallRect.x, leftWallRect.y, leftWallRect.width, leftWallRect.height, WALL_COLOR, OUTLINE);
  drawGrid(ctx, leftWallRect, wallTileWidth, wallTileHeight, scale, wallScale);
  drawLabel(ctx, "Left wall", leftWallRect.x + leftWallRect.width / 2, leftWallRect.y - 18);

  const rightWallRect = {
    x: floorX + floorPxW + 40,
    y: floorY,
    width: floorPxH,
    height: wallHeight * wallScale,
  };
  drawRect(ctx, rightWallRect.x, rightWallRect.y, rightWallRect.width, rightWallRect.height, WALL_COLOR, OUTLINE);
  drawGrid(ctx, rightWallRect, wallTileWidth, wallTileHeight, scale, wallScale);
  drawLabel(ctx, "Right wall", rightWallRect.x + rightWallRect.width / 2, rightWallRect.y - 18);

  ctx.beginPath();
  ctx.strokeStyle = "rgba(148, 163, 184, 0.35)";
  ctx.setLineDash([8, 10]);
  ctx.moveTo(floorRect.x, floorRect.y + floorRect.height / 2);
  ctx.lineTo(leftWallRect.x + leftWallRect.width, floorRect.y + floorRect.height / 2);
  ctx.moveTo(floorRect.x + floorRect.width, floorRect.y + floorRect.height / 2);
  ctx.lineTo(rightWallRect.x, floorRect.y + floorRect.height / 2);
  ctx.stroke();
  ctx.setLineDash([]);
}

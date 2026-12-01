
import type { LevelData, Pt } from "./types";

function seededRandom(seed: number) {
  let value = seed >>> 0;
  return () => {
    value = (value * 1664525 + 1013904223) >>> 0;
    return value / 4294967296;
  };
}

export function generateDailyMaze(date = new Date()): LevelData {
  const seed = Number(
    `${date.getUTCFullYear()}${String(date.getUTCMonth() + 1).padStart(2, "0")}${String(date.getUTCDate()).padStart(2, "0")}`
  );

  const random = seededRandom(seed);
  const width = 11;
  const height = 13;
  const grid = Array.from({ length: height }, () => Array(width).fill(1));

  const start: Pt = { x: 1, y: 1 };
  const exit: Pt = { x: width - 2, y: height - 2 };

  const carve = (x: number, y: number) => {
    grid[y][x] = 0;

    const directions = [
      [0, -2], [0, 2], [-2, 0], [2, 0],
    ].sort(() => random() - 0.5);

    for (const [dx, dy] of directions) {
      const nx = x + dx;
      const ny = y + dy;

      if (
        nx > 0 && ny > 0 &&
        nx < width - 1 && ny < height - 1 &&
        grid[ny][nx] === 1
      ) {
        grid[y + dy / 2][x + dx / 2] = 0;
        carve(nx, ny);
      }
    }
  };

  carve(start.x, start.y);

  return {
    diff: "normal",
    level: 1,
    name: "Daily Challenge",
    width,
    height,
    grid,
    start,
    exit,
    keys: [],
    doors: [],
    gates: [],
    switchPos: null,
    traps: [],
    checkpoints: [],
    sentinels: [],
    parTime: 90,
    parMoves: 100,
    hearts: 5,
    hints: 3,
    fogRadius: 0,
    sentinelSpeed: 0,
    spikeCycle: 0,
    stepMs: 130,
  };
}

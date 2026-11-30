// Coordinates are tile centers. X increases to the right and Z toward the viewer.
export const WIDTH = 7;
export const DEPTH = 5;
export const ROUND_SECONDS = 45;
export const FUSES = [
  { x: 0, z: 0 },
  { x: 3, z: 0 },
  { x: 6, z: 0 },
];
export const EXIT = { x: 6, z: 4 };

export function initialState(phase = "ready") {
  return {
    phase,
    player: { x: 0, z: 4 },
    patrol: { x: 1, z: 2 },
    direction: 1,
    collected: new Set(),
    remaining: ROUND_SECONDS,
    moves: 0,
    event: "",
  };
}

export function advanceClock(state, seconds) {
  if (state.phase !== "playing") return;
  state.remaining = Math.max(0, state.remaining - seconds);
  if (state.remaining === 0) state.phase = "timeout";
}

function sameTile(a, b) {
  return a.x === b.x && a.z === b.z;
}

export function move(state, dx, dz) {
  if (state.phase !== "playing") return;
  const next = { x: state.player.x + dx, z: state.player.z + dz };
  if (next.x < 0 || next.x >= WIDTH || next.z < 0 || next.z >= DEPTH) return;

  const patrol = { x: state.patrol.x + state.direction, z: 2 };
  const swap = sameTile(next, state.patrol) && sameTile(patrol, state.player);
  state.player = next;
  state.patrol = patrol;
  state.moves++;
  state.event = "";
  if (patrol.x === 1 || patrol.x === 5) state.direction *= -1;
  if (sameTile(next, patrol) || swap) {
    state.phase = "contact";
    return;
  }

  const fuse = FUSES.findIndex((tile) => sameTile(tile, next));
  if (fuse !== -1 && !state.collected.has(fuse)) {
    state.collected.add(fuse);
    state.event = "pickup";
  }
  if (sameTile(next, EXIT)) {
    if (state.collected.size === FUSES.length) state.phase = "won";
    else state.event = "locked";
  }
}

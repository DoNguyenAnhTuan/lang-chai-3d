export const WORLD_LIMIT = 10.8;
export const WALK_LIMIT = 10.3;

const OBSTACLES = [
  { x: 4, z: -3, halfX: 2.4, halfZ: 2.1 },
  { x: 8, z: 2, halfX: 2.2, halfZ: 1.3 },
];

export function getGroundHeight(x, z) {
  const radius = Math.hypot(x, z);

  if (radius <= 8.2) {
    return 0.78;
  }

  if (radius < WORLD_LIMIT) {
    const slope = (radius - 8.2) / (WORLD_LIMIT - 8.2);
    return 0.78 - slope * 0.78;
  }

  return -0.1;
}

export function isBlocked(x, z) {
  return OBSTACLES.some(
    (obstacle) =>
      Math.abs(x - obstacle.x) < obstacle.halfX &&
      Math.abs(z - obstacle.z) < obstacle.halfZ,
  );
}

export function clampToWalkable(x, z, previousX = x, previousZ = z) {
  let nextX = x;
  let nextZ = z;
  const radius = Math.hypot(nextX, nextZ);

  if (radius > WALK_LIMIT) {
    const scale = WALK_LIMIT / radius;
    nextX *= scale;
    nextZ *= scale;
  }

  if (isBlocked(nextX, nextZ)) {
    return { x: previousX, z: previousZ };
  }

  return { x: nextX, z: nextZ };
}

export function isFishingPosition(x, z, rotationY) {
  const radius = Math.hypot(x, z);
  const onDock =
    Math.abs(x + 6) < 2 &&
    z > 1.4 &&
    z < 6.8;

  if (!onDock && radius < 7.4) {
    return false;
  }

  const facingX = Math.sin(rotationY);
  const facingZ = Math.cos(rotationY);
  const outwardX = onDock ? 0 : x / radius;
  const outwardZ = onDock ? 1 : z / radius;
  const dot = facingX * outwardX + facingZ * outwardZ;

  return dot > 0.55;
}

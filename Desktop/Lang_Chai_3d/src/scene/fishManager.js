import * as THREE from "three";
import { MAX_FISH } from "../game/constants.js";

export function getFishModelCount(fish) {
  if (!Number.isInteger(fish) || fish < 0 || fish > MAX_FISH) {
    throw new Error("Số cá phải là số nguyên từ 0 đến 100");
  }

  return Math.min(20, Math.ceil(fish / 5));
}

function createFishObject(index) {
  const fish = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 12, 8),
    new THREE.MeshStandardMaterial({
      color: index % 2 === 0 ? 0xffa726 : 0xf7cf4a,
      roughness: 0.65,
    }),
  );
  body.scale.set(1.5, 0.7, 0.7);
  body.castShadow = true;
  fish.add(body);

  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.45, 0.72, 3),
    new THREE.MeshStandardMaterial({ color: 0xff8f00 }),
  );
  tail.position.x = -0.95;
  tail.rotation.z = Math.PI / 2;
  tail.castShadow = true;
  fish.add(tail);

  fish.userData.phase = index * 0.63;
  fish.userData.speed = 0.18 + (index % 5) * 0.025;
  fish.userData.radius = 3.5 + (index % 6) * 0.55;
  return fish;
}

export function createFishManager(scene) {
  const group = new THREE.Group();
  const fishObjects = Array.from({ length: 20 }, (_, index) => {
    const fish = createFishObject(index);
    group.add(fish);
    return fish;
  });

  scene.add(group);
  let visibleCount = 0;
  let elapsed = 0;

  function setFishCount(fish) {
    visibleCount = getFishModelCount(fish);

    fishObjects.forEach((fishObject, index) => {
      fishObject.visible = index < visibleCount;
    });
  }

  function update(delta) {
    elapsed += delta;

    fishObjects.forEach((fishObject, index) => {
      if (!fishObject.visible) {
        return;
      }

      const angle =
        elapsed * fishObject.userData.speed +
        fishObject.userData.phase;
      const radius = fishObject.userData.radius;
      fishObject.position.set(
        Math.cos(angle) * radius,
        0.15 + Math.sin(angle * 2) * 0.08,
        Math.sin(angle) * radius,
      );
      fishObject.rotation.y = -angle + Math.PI / 2;
    });
  }

  setFishCount(0);

  return {
    setFishCount,
    update,
    getVisibleCount: () => visibleCount,
    dispose() {
      scene.remove(group);
      group.traverse((object) => {
        object.geometry?.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        for (const material of materials) {
          material?.dispose();
        }
      });
    },
  };
}

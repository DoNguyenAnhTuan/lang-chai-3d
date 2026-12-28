import * as THREE from "three";
import {
  clampToWalkable,
  getGroundHeight,
  isFishingPosition,
} from "./movementRules.js";

function createBobber() {
  const bobber = new THREE.Group();
  const float = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xf26b5b, roughness: 0.55 }),
  );
  float.scale.set(1, 0.72, 1);
  float.castShadow = true;
  bobber.add(float);

  const line = new THREE.Mesh(
    new THREE.CylinderGeometry(0.018, 0.018, 1.4, 8),
    new THREE.MeshStandardMaterial({ color: 0xffffff }),
  );
  line.position.y = 0.72;
  bobber.add(line);

  bobber.visible = false;
  return bobber;
}

export function createMovementController({
  scene,
  player,
  camera,
  controls,
  root,
  animations = [],
}) {
  const keys = new Set();
  const bobber = createBobber();
  scene.add(bobber);

  let enabled = true;
  let mixer = null;
  let walkingAction = null;
  let bobberElapsed = 0;
  let bobberTarget = null;
  let bobberStart = null;
  let moving = false;

  player.position.set(0, getGroundHeight(0, 0), 0);
  player.rotation.y = 0;

  if (animations.length > 0) {
    mixer = new THREE.AnimationMixer(player);
    const walkingClip =
      animations.find((clip) => clip.name.includes("Walk")) ??
      animations.find((clip) => clip.name.includes("Run"));

    if (walkingClip) {
      walkingAction = mixer.clipAction(walkingClip);
      walkingAction.setLoop(THREE.LoopRepeat, Infinity);
      walkingAction.timeScale = 1.25;
      walkingAction.play();
      walkingAction.paused = true;
    }
  }

  function setKey(event, pressed) {
    const key = event.key.toLowerCase();
    const supported = [
      "w",
      "a",
      "s",
      "d",
      "arrowup",
      "arrowdown",
      "arrowleft",
      "arrowright",
    ];

    if (supported.includes(key)) {
      event.preventDefault();
      if (pressed) {
        keys.add(key);
      } else {
        keys.delete(key);
      }
    }
  }

  function handleKeyDown(event) {
    setKey(event, true);
  }

  function handleKeyUp(event) {
    setKey(event, false);
  }

  const mobileButtons = Array.from(
    root.querySelectorAll("[data-move]"),
  );

  function handleMobileStart(event) {
    event.preventDefault();
    keys.add(event.currentTarget.dataset.move);
  }

  function handleMobileEnd(event) {
    event.preventDefault();
    keys.delete(event.currentTarget.dataset.move);
  }

  for (const button of mobileButtons) {
    button.addEventListener("pointerdown", handleMobileStart);
    button.addEventListener("pointerup", handleMobileEnd);
    button.addEventListener("pointerleave", handleMobileEnd);
    button.addEventListener("pointercancel", handleMobileEnd);
  }

  window.addEventListener("keydown", handleKeyDown);
  window.addEventListener("keyup", handleKeyUp);

  function getInput() {
    const forward =
      Number(keys.has("w") || keys.has("arrowup")) -
      Number(keys.has("s") || keys.has("arrowdown"));
    const side =
      Number(keys.has("d") || keys.has("arrowright")) -
      Number(keys.has("a") || keys.has("arrowleft"));

    return { forward, side };
  }

  function setPlayerPosition(x, z) {
    const next = clampToWalkable(x, z, 0, 0);
    player.position.x = next.x;
    player.position.z = next.z;
    player.position.y = getGroundHeight(next.x, next.z);

    const target = player.position.clone();
    target.y += 1.2;
    controls.target.copy(target);
    camera.position.copy(target).add(new THREE.Vector3(0, 7.5, 12));
  }

  function update(delta) {
    if (mixer) {
      mixer.update(delta);
    }

    if (bobberTarget && bobberStart) {
      bobberElapsed += delta;
      const progress = Math.min(bobberElapsed / 0.7, 1);
      bobber.position.lerpVectors(
        bobberStart,
        bobberTarget,
        1 - Math.pow(1 - progress, 3),
      );
      bobber.position.y =
        bobberStart.y +
        (bobberTarget.y - bobberStart.y) * progress -
        Math.sin(progress * Math.PI) * 1.8;
      bobber.rotation.z = Math.sin(progress * Math.PI * 4) * 0.12;

      if (progress >= 1) {
        bobberTarget = null;
        bobberStart = null;
      }
    }

    if (!enabled) {
      moving = false;
      if (walkingAction) {
        walkingAction.paused = true;
      }
      return;
    }

    const input = getInput();
    moving = input.forward !== 0 || input.side !== 0;

    if (moving) {
      const length = Math.hypot(input.forward, input.side);
      const forward = input.forward / length;
      const side = input.side / length;
      const speed = 4.4;
      const nextX = player.position.x + side * speed * delta;
      const nextZ = player.position.z - forward * speed * delta;
      const next = clampToWalkable(
        nextX,
        nextZ,
        player.position.x,
        player.position.z,
      );

      player.position.x = next.x;
      player.position.z = next.z;
      player.position.y = getGroundHeight(next.x, next.z);
      player.rotation.y = Math.atan2(side, forward);

      if (walkingAction) {
        walkingAction.paused = false;
      }
    } else if (walkingAction) {
      walkingAction.paused = true;
    }

    const target = player.position.clone();
    target.y += 1.2;
    controls.target.lerp(target, 0.12);
    camera.position.lerp(
      target.clone().add(new THREE.Vector3(0, 7.5, 12)),
      0.08,
    );
  }

  function dropBobber() {
    const facing = new THREE.Vector3(
      Math.sin(player.rotation.y),
      0,
      Math.cos(player.rotation.y),
    );
    bobberStart = player.position.clone();
    bobberStart.y = 4.2;
    bobberTarget = player.position.clone().add(facing.multiplyScalar(3.2));
    bobberTarget.y = 0.05;
    bobber.position.copy(bobberStart);
    bobber.visible = true;
    bobberElapsed = 0;
  }

  function hideBobber() {
    bobber.visible = false;
    bobberTarget = null;
    bobberStart = null;
  }

  function canFish() {
    return isFishingPosition(
      player.position.x,
      player.position.z,
      player.rotation.y,
    );
  }

  function setEnabled(value) {
    enabled = value;
    if (!enabled) {
      keys.clear();
      moving = false;
    }
  }

  function dispose() {
    window.removeEventListener("keydown", handleKeyDown);
    window.removeEventListener("keyup", handleKeyUp);

    for (const button of mobileButtons) {
      button.removeEventListener("pointerdown", handleMobileStart);
      button.removeEventListener("pointerup", handleMobileEnd);
      button.removeEventListener("pointerleave", handleMobileEnd);
      button.removeEventListener("pointercancel", handleMobileEnd);
    }

    scene.remove(bobber);
    bobber.traverse((object) => {
      object.geometry?.dispose();
      object.material?.dispose();
    });
  }

  return {
    update,
    dropBobber,
    hideBobber,
    canFish,
    setEnabled,
    setPosition: setPlayerPosition,
    getPosition: () => player.position.clone(),
    getRotation: () => player.rotation.y,
    dispose,
  };
}

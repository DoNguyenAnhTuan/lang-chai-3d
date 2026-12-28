import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createEnvironment } from "./environment.js";
import { createFishManager } from "./fishManager.js";
import { createMovementController } from "./movementController.js";

export async function createScene(container) {
  const canvas = container.querySelector("#game-canvas");
  if (!canvas) {
    throw new Error("Không tìm thấy canvas cảnh 3D");
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);
  scene.fog = new THREE.Fog(0x87ceeb, 45, 150);

  const camera = new THREE.PerspectiveCamera(
    45,
    container.clientWidth / Math.max(container.clientHeight, 1),
    0.1,
    500,
  );
  camera.position.set(18, 12, 22);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 8;
  controls.maxDistance = 45;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.target.set(0, 1, 0);

  const environment = await createEnvironment(scene, renderer);
  const fishManager = createFishManager(scene);
  const movement = createMovementController({
    scene,
    player: environment.player,
    camera,
    controls,
    root: container,
    animations: environment.animations,
  });

  const clock = new THREE.Clock();
  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / Math.max(height, 1);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };

  window.addEventListener("resize", resize);
  resize();

  const introState = {
    active: false,
    elapsed: 0,
    duration: 6,
  };

  function startIntro() {
    introState.active = true;
    introState.elapsed = 0;
    controls.enabled = false;
    movement.setEnabled(false);
    environment.boat.position.set(18, 0.2, 10);
  }

  function skipIntro() {
    introState.active = false;
    controls.enabled = true;
    movement.setEnabled(true);
    environment.boat.position.set(8, 0.2, 7);
    environment.boat.rotation.y = -0.4;
    camera.position.set(10, 8, 18);
    camera.lookAt(0, 1, 0);
    controls.target.set(0, 1, 0);
  }

  renderer.setAnimationLoop(() => {
    const delta = clock.getDelta();
    if (introState.active) {
      introState.elapsed += delta;
      const progress = Math.min(introState.elapsed / introState.duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      camera.position.set(
        THREE.MathUtils.lerp(22, 10, eased),
        THREE.MathUtils.lerp(14, 8, eased),
        THREE.MathUtils.lerp(28, 18, eased),
      );
      camera.lookAt(0, 1, 0);

      environment.boat.position.x =
        THREE.MathUtils.lerp(18, 8, eased);
      environment.boat.position.z =
        THREE.MathUtils.lerp(10, 7, eased);
      environment.boat.position.y =
        0.2 + Math.sin(progress * Math.PI * 6) * 0.12;

      if (progress >= 1) {
        introState.active = false;
        controls.enabled = true;
        movement.setEnabled(true);
      }
    }
    controls.update(delta);
    movement.update(delta);
    if (environment.water) {
      environment.water.material.uniforms.time.value += delta;
    }
    fishManager.update(delta);
    renderer.render(scene, camera);
  });

  return {
    scene,
    camera,
    renderer,
    controls,
    fishManager,
    movement,
    startIntro,
    skipIntro,
    getIntroState() {
      return {
        active: introState.active,
        elapsed: introState.elapsed,
        boatPosition: environment.boat.position.clone(),
        cameraPosition: camera.position.clone(),
      };
    },
    dispose() {
      window.removeEventListener("resize", resize);
      renderer.setAnimationLoop(null);
      controls.dispose();
      fishManager.dispose();
      movement.dispose();
      scene.traverse((object) => {
        object.geometry?.dispose();
        const materials = Array.isArray(object.material)
          ? object.material
          : [object.material];
        for (const material of materials) {
          if (!material) {
            continue;
          }
          for (const value of Object.values(material)) {
            if (value?.isTexture) {
              value.dispose();
            }
          }
          material.dispose();
        }
      });
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}

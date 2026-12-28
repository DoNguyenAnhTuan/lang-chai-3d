import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { Sky } from "three/addons/objects/Sky.js";
import { Water } from "three/addons/objects/Water.js";

function createIsland() {
  const island = new THREE.Group();

  const ground = new THREE.Mesh(
    new THREE.CylinderGeometry(9, 11, 1.2, 48),
    new THREE.MeshStandardMaterial({ color: 0x74b95a, roughness: 0.9 }),
  );
  ground.position.y = -0.25;
  ground.receiveShadow = true;
  island.add(ground);

  const beach = new THREE.Mesh(
    new THREE.CylinderGeometry(6.5, 8.5, 0.45, 48),
    new THREE.MeshStandardMaterial({ color: 0xe8cf91, roughness: 1 }),
  );
  beach.position.y = 0.35;
  beach.receiveShadow = true;
  island.add(beach);

  return island;
}

function createDock() {
  const dock = new THREE.Group();
  const wood = new THREE.MeshStandardMaterial({
    color: 0x8a552e,
    roughness: 0.85,
  });

  for (let index = 0; index < 7; index += 1) {
    const plank = new THREE.Mesh(
      new THREE.BoxGeometry(0.7, 0.18, 5.2),
      wood,
    );
    plank.position.set((index - 3) * 0.72, 0.35, 0);
    plank.castShadow = true;
    dock.add(plank);
  }

  dock.position.set(-6, 0, 4);
  dock.rotation.y = -0.25;
  return dock;
}

function createHouse() {
  const house = new THREE.Group();
  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(4, 3, 3.5),
    new THREE.MeshStandardMaterial({ color: 0xf2c96d, roughness: 0.8 }),
  );
  walls.position.y = 1.7;
  walls.castShadow = true;
  house.add(walls);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(3.2, 2, 4),
    new THREE.MeshStandardMaterial({ color: 0x8e3f24, roughness: 0.9 }),
  );
  roof.position.y = 4.2;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  house.add(roof);

  house.position.set(4, 0.45, -3);
  return house;
}

function createBoat() {
  const boat = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(4.5, 0.8, 2),
    new THREE.MeshStandardMaterial({ color: 0x2d7f9e, roughness: 0.65 }),
  );
  hull.position.y = 0.5;
  hull.castShadow = true;
  boat.add(hull);

  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 3.5, 12),
    new THREE.MeshStandardMaterial({ color: 0x7a4f2c }),
  );
  mast.position.set(0, 2.2, 0);
  mast.castShadow = true;
  boat.add(mast);

  boat.position.set(8, 0.2, 7);
  boat.rotation.y = -0.4;
  return boat;
}

function createFish() {
  const fish = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xffa726, roughness: 0.6 }),
  );
  body.scale.set(1.6, 0.7, 0.7);
  body.castShadow = true;
  fish.add(body);

  const tail = new THREE.Mesh(
    new THREE.ConeGeometry(0.48, 0.8, 3),
    new THREE.MeshStandardMaterial({ color: 0xff8f00 }),
  );
  tail.position.x = -1;
  tail.rotation.z = Math.PI / 2;
  tail.castShadow = true;
  fish.add(tail);

  fish.position.set(0, 0.2, 0);
  return fish;
}

function createFallbackCharacter() {
  const character = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.55, 1.2, 8, 16),
    new THREE.MeshStandardMaterial({ color: 0x4a90e2 }),
  );
  body.position.y = 1.35;
  body.castShadow = true;
  character.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0xf1b27a }),
  );
  head.position.y = 2.65;
  head.castShadow = true;
  character.add(head);

  character.position.set(-2, 0.5, -1);
  return character;
}

async function addRobotCharacter(scene) {
  const loader = new GLTFLoader();

  try {
    const gltf = await loader.loadAsync("/models/RobotExpressive.glb");
    gltf.scene.scale.setScalar(0.55);
    gltf.scene.position.set(-2, 0.55, -1);
    gltf.scene.rotation.y = Math.PI * 0.15;
    gltf.scene.traverse((object) => {
      if (object.isMesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });
    scene.add(gltf.scene);
  } catch (error) {
    console.error("Không thể tải RobotExpressive.glb; dùng nhân vật hình khối.", error);
    scene.add(createFallbackCharacter());
  }
}

function addSky(scene, water) {
  const sky = new Sky();
  sky.scale.setScalar(1000);
  scene.add(sky);

  const sun = new THREE.Vector3();
  const uniforms = sky.material.uniforms;
  uniforms.turbidity.value = 8;
  uniforms.rayleigh.value = 2;
  uniforms.mieCoefficient.value = 0.005;
  uniforms.mieDirectionalG.value = 0.8;

  const phi = THREE.MathUtils.degToRad(90 - 22);
  const theta = THREE.MathUtils.degToRad(180);
  sun.setFromSphericalCoords(1, phi, theta);
  uniforms.sunPosition.value.copy(sun);

  water.material.uniforms.sunDirection.value.copy(sun).normalize();
}

function createWater(scene) {
  const textureLoader = new THREE.TextureLoader();
  const normals = textureLoader.load("/textures/waternormals.jpg");
  normals.wrapS = THREE.RepeatWrapping;
  normals.wrapT = THREE.RepeatWrapping;
  normals.repeat.set(4, 4);

  const water = new Water(new THREE.PlaneGeometry(80, 80), {
    textureWidth: 512,
    textureHeight: 512,
    waterNormals: normals,
    sunDirection: new THREE.Vector3(),
    sunColor: 0xffffff,
    waterColor: 0x2b78a8,
    distortionScale: 3.5,
    fog: true,
  });
  water.rotation.x = -Math.PI / 2;
  water.position.y = -0.1;
  scene.add(water);
  return water;
}

export async function createEnvironment(scene) {
  const water = createWater(scene);
  addSky(scene, water);

  const island = createIsland();
  island.position.y = -0.1;
  scene.add(island);

  const dock = createDock();
  scene.add(dock);
  scene.add(createHouse());
  scene.add(createBoat());

  const fish = createFish();
  fish.position.set(2, 0.25, 5);
  scene.add(fish);

  await addRobotCharacter(scene);

  const hemisphere = new THREE.HemisphereLight(0xffffff, 0x7a5a3a, 2);
  scene.add(hemisphere);

  const sun = new THREE.DirectionalLight(0xfff2d6, 3);
  sun.position.set(-12, 18, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);
}

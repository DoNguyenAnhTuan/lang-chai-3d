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
  boat.name = "fishing-boat";
  return boat;
}

function createPalmTree(x, z, scale = 1) {
  const palm = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.32, 3.4, 10),
    new THREE.MeshStandardMaterial({ color: 0x7a4f2c, roughness: 0.9 }),
  );
  trunk.position.y = 1.7;
  trunk.rotation.z = -0.08;
  trunk.castShadow = true;
  palm.add(trunk);

  for (let index = 0; index < 7; index += 1) {
    const angle = (index / 7) * Math.PI * 2;
    const leaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 12, 8),
      new THREE.MeshStandardMaterial({ color: 0x219b59, roughness: 0.85 }),
    );
    leaf.position.set(
      Math.cos(angle) * 0.9,
      3.45,
      Math.sin(angle) * 0.9,
    );
    leaf.scale.set(2.8, 0.18, 0.55);
    leaf.rotation.y = -angle;
    leaf.castShadow = true;
    palm.add(leaf);
  }

  palm.position.set(x, 0.55, z);
  palm.scale.setScalar(scale);
  return palm;
}

function createKiosk() {
  const kiosk = new THREE.Group();
  const counter = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.7, 1.8),
    new THREE.MeshStandardMaterial({ color: 0x9b6338, roughness: 0.85 }),
  );
  counter.position.y = 1;
  counter.castShadow = true;
  kiosk.add(counter);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(2.7, 1.1, 4),
    new THREE.MeshStandardMaterial({ color: 0xf26b5b, roughness: 0.8 }),
  );
  roof.position.y = 2.7;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  kiosk.add(roof);

  kiosk.position.set(8, 0.45, 2);
  return kiosk;
}

function createPathSegment(start, end, width = 1.25) {
  const dx = end.x - start.x;
  const dz = end.z - start.z;
  const length = Math.hypot(dx, dz);
  const path = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.08, length),
    new THREE.MeshStandardMaterial({
      color: 0xd8b36a,
      roughness: 1,
    }),
  );
  path.position.set(
    (start.x + end.x) / 2,
    0.72,
    (start.z + end.z) / 2,
  );
  path.rotation.y = Math.atan2(dx, dz);
  path.receiveShadow = true;
  return path;
}

function createSign(text, x, z) {
  const sign = new THREE.Group();
  const post = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.12, 1.8, 8),
    new THREE.MeshStandardMaterial({ color: 0x67432e, roughness: 0.9 }),
  );
  post.position.y = 0.9;
  post.castShadow = true;
  sign.add(post);

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext("2d");
  context.fillStyle = "#fff4d1";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#087b9b";
  context.font = "bold 48px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2);

  const label = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.6),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
    }),
  );
  label.position.y = 1.65;
  sign.add(label);
  sign.position.set(x, 0.72, z);
  return sign;
}

function createVillagePaths() {
  const paths = new THREE.Group();
  const central = { x: 0, z: 0 };
  const branches = [
    { x: 0, z: 8.6, name: "BÃI BIỂN" },
    { x: 8, z: 2, name: "CỬA HÀNG" },
    { x: 4, z: -3, name: "NHÀ CHÀI" },
    { x: -8, z: -7, name: "HỒ" },
    { x: 8, z: -8, name: "SÔNG" },
    { x: -6, z: 4, name: "CẦU" },
  ];

  for (const branch of branches) {
    paths.add(createPathSegment(central, branch, 1.15));
    paths.add(createSign(branch.name, branch.x, branch.z));
  }

  return paths;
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
    return {
      object: gltf.scene,
      animations: gltf.animations,
    };
  } catch (error) {
    console.error("Không thể tải RobotExpressive.glb; dùng nhân vật hình khối.", error);
    const fallback = createFallbackCharacter();
    scene.add(fallback);
    return {
      object: fallback,
      animations: [],
    };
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
  const boat = createBoat();
  scene.add(boat);
  scene.add(createKiosk());
  scene.add(createPalmTree(-9, -7, 1.05));
  scene.add(createPalmTree(9, -8, 0.95));
  scene.add(createPalmTree(-11, 5, 0.9));
  scene.add(createPalmTree(11, 5, 1));
  scene.add(createVillagePaths());

  const character = await addRobotCharacter(scene);

  const hemisphere = new THREE.HemisphereLight(0xffffff, 0x7a5a3a, 2);
  scene.add(hemisphere);

  const sun = new THREE.DirectionalLight(0xfff2d6, 3);
  sun.position.set(-12, 18, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  return {
    boat,
    player: character.object,
    animations: character.animations,
    water,
  };
}

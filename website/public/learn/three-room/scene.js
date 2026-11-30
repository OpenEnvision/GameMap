import * as THREE from "./vendor/three.module.min.js";
import { WIDTH, DEPTH, EXIT, FUSES } from "./rules.js";

export function makeScene(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x192427);
  const camera = new THREE.OrthographicCamera(-4, 4, 3, -3, 0.1, 40);
  camera.position.set(3, 10, 8);
  camera.lookAt(3, 0, 2);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xa4b8b3, 1.8));
  const sun = new THREE.DirectionalLight(0xfff0d2, 2.4);
  sun.position.set(-2, 8, 4);
  scene.add(sun);

  function mesh(geometry, color, x, y, z) {
    const object = new THREE.Mesh(
      geometry,
      new THREE.MeshStandardMaterial({ color, roughness: 0.82 }),
    );
    object.position.set(x, y, z);
    scene.add(object);
    return object;
  }

  const tile = new THREE.BoxGeometry(0.97, 0.16, 0.97);
  for (let z = 0; z < DEPTH; z++) {
    for (let x = 0; x < WIDTH; x++) {
      mesh(tile, (x + z) % 2 ? 0x667c77 : 0x748b84, x, -0.09, z);
    }
  }
  // Two thin rails mark the patrol's path without changing the walkable tiles.
  const rail = new THREE.BoxGeometry(4.55, 0.018, 0.035);
  for (const z of [1.68, 2.32]) mesh(rail, 0x683d32, 3, 0, z);

  const token = new THREE.OctahedronGeometry(0.31);
  const fuses = FUSES.map(({ x, z }) => mesh(token, 0xffbf3c, x, 0.32, z));
  const player = mesh(
    new THREE.CapsuleGeometry(0.21, 0.26, 4, 12),
    0x1cb8ff,
    0,
    0.35,
    4,
  );
  const patrol = mesh(
    new THREE.ConeGeometry(0.32, 0.72, 4),
    0xdc493d,
    1,
    0.36,
    2,
  );

  const post = new THREE.BoxGeometry(0.11, 0.68, 0.15);
  for (const offset of [-0.35, 0.35])
    mesh(post, 0xe4dfc6, EXIT.x + offset, 0.34, EXIT.z);
  const barrier = mesh(
    new THREE.BoxGeometry(0.8, 0.15, 0.15),
    0xe4dfc6,
    EXIT.x,
    0.49,
    EXIT.z,
  );

  function fit() {
    const { width, height } = canvas.getBoundingClientRect();
    if (width === 0 || height === 0) return;
    const aspect = width / height;
    const halfHeight = Math.max(2.7, 3.9 / aspect);
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.right = halfHeight * aspect;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }
  function draw(state) {
    player.position.set(state.player.x, 0.35, state.player.z);
    patrol.position.set(state.patrol.x, 0.36, state.patrol.z);
    fuses.forEach((object, i) => {
      object.visible = !state.collected.has(i);
    });
    barrier.visible = state.collected.size !== FUSES.length;
    renderer.render(scene, camera);
  }
  return { fit, draw };
}

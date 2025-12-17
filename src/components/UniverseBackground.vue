<template>
  <div class="universe-bg" aria-hidden="true">
    <div ref="mountEl" class="mount"></div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import * as THREE from "three";

const mountEl = ref<HTMLDivElement | null>(null);

type UniverseResources = {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  galaxy: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  stars: THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;
  spriteTexture: THREE.Texture;
  clock: THREE.Clock;
  animationFrameId: number;
  render: () => void;
  cleanup: () => void;
};

let resources: UniverseResources | null = null;

function prefersReducedMotion(): boolean {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
}

function pickCounts() {
  const cores = navigator.hardwareConcurrency ?? 8;
  const isSmallScreen = Math.min(window.innerWidth, window.innerHeight) < 768;

  if (prefersReducedMotion()) return { galaxy: 20_000, stars: 1_800 };
  if (isSmallScreen || cores <= 4) return { galaxy: 45_000, stars: 3_000 };
  return { galaxy: 80_000, stars: 5_000 };
}

function generateSprite(): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 32;

  const context = canvas.getContext("2d");
  if (!context) {
    const fallback = new THREE.Texture();
    fallback.needsUpdate = true;
    return fallback;
  }

  const gradient = context.createRadialGradient(16, 16, 0, 16, 16, 16);
  gradient.addColorStop(0, "rgba(255, 255, 255, 1)");
  gradient.addColorStop(0.2, "rgba(255, 255, 255, 0.8)");
  gradient.addColorStop(0.5, "rgba(255, 255, 255, 0.2)");
  gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, 32, 32);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function generateGalaxy({
  scene,
  spriteTexture,
  count
}: {
  scene: THREE.Scene;
  spriteTexture: THREE.Texture;
  count: number;
}): THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial> {
  const params = {
    size: 0.015,
    radius: 40,
    branches: 5,
    spin: 1.2,
    randomness: 0.25,
    randomnessPower: 3,
    insideColor: "#ff6030",
    outsideColor: "#1b3984"
  } as const;

  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const colorInside = new THREE.Color(params.insideColor);
  const colorOutside = new THREE.Color(params.outsideColor);
  const mixedColor = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;

    const radius = Math.random() * params.radius;
    const spinAngle = radius * params.spin;
    const branchAngle = ((i % params.branches) / params.branches) * Math.PI * 2;

    const randomX =
      Math.pow(Math.random(), params.randomnessPower) *
      (Math.random() < 0.5 ? 1 : -1) *
      params.randomness *
      radius;
    const randomY =
      Math.pow(Math.random(), params.randomnessPower) *
      (Math.random() < 0.5 ? 1 : -1) *
      params.randomness *
      radius;
    const randomZ =
      Math.pow(Math.random(), params.randomnessPower) *
      (Math.random() < 0.5 ? 1 : -1) *
      params.randomness *
      radius;

    positions[i3] = Math.cos(branchAngle + spinAngle) * radius + randomX;
    positions[i3 + 1] = randomY;
    positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + randomZ;

    mixedColor.copy(colorInside);
    mixedColor.lerp(colorOutside, radius / params.radius);
    colors[i3] = mixedColor.r;
    colors[i3 + 1] = mixedColor.g;
    colors[i3 + 2] = mixedColor.b;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: params.size,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexColors: true,
    map: spriteTexture,
    transparent: true,
    opacity: 0.8
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);
  return points;
}

function generateBackgroundStars({
  scene,
  count
}: {
  scene: THREE.Scene;
  count: number;
}): THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial> {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 300;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    size: 0.1,
    sizeAttenuation: true,
    color: 0xffffff,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);
  return points;
}

onMounted(() => {
  const mount = mountEl.value;
  if (!mount) return;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  } catch {
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.5;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";

  mount.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.015);

  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.set(0, 0, 3);

  const spriteTexture = generateSprite();
  const counts = pickCounts();
  const galaxy = generateGalaxy({ scene, spriteTexture, count: counts.galaxy });
  const stars = generateBackgroundStars({ scene, count: counts.stars });
  const clock = new THREE.Clock();

  const target = new THREE.Vector3();
  const spherical = new THREE.Spherical();
  spherical.setFromVector3(camera.position.clone().sub(target));

  const orbitPosition = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();
  const panOffset = new THREE.Vector3();

  const updateCamera = () => {
    orbitPosition.setFromSpherical(spherical);
    camera.position.copy(target).add(orbitPosition);
    camera.lookAt(target);
  };
  updateCamera();

  const render = () => renderer.render(scene, camera);

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    render();
  };
  window.addEventListener("resize", onResize);

  const rotateSpeed = 0.5;
  const zoomSpeed = 1.0;
  const panSpeed = 1.0;
  const minRadius = 1;
  const maxRadius = 200;

  let isDragging = false;
  let dragMode: "rotate" | "pan" = "rotate";
  let prevX = 0;
  let prevY = 0;

  const rotate = (dx: number, dy: number) => {
    const thetaDelta = -(dx * 0.005 * rotateSpeed);
    const phiDelta = -(dy * 0.005 * rotateSpeed);
    spherical.theta += thetaDelta;
    spherical.phi += phiDelta;
    spherical.makeSafe();
    updateCamera();
  };

  const zoom = (deltaY: number) => {
    const delta = Math.sign(deltaY);
    spherical.radius += delta * 2 * zoomSpeed;
    spherical.radius = Math.max(minRadius, Math.min(maxRadius, spherical.radius));
    updateCamera();
  };

  const pan = (dx: number, dy: number) => {
    const distance = spherical.radius;
    const scale = 0.002 * distance * panSpeed;

    camera.getWorldDirection(forward);
    right.crossVectors(forward, camera.up).normalize();
    up.crossVectors(right, forward).normalize();

    panOffset.copy(right).multiplyScalar(-dx * scale);
    panOffset.addScaledVector(up, dy * scale);
    target.add(panOffset);
    updateCamera();
  };

  const shouldHandle = (e: PointerEvent | WheelEvent | MouseEvent) => e.altKey && !prefersReducedMotion();

  const onPointerDown = (e: PointerEvent) => {
    if (!e.altKey) return;
    if (e.button !== 0 && e.button !== 2) return;
    isDragging = true;
    dragMode = e.button === 2 ? "pan" : "rotate";
    prevX = e.clientX;
    prevY = e.clientY;
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;

    if (dragMode === "rotate") rotate(dx, dy);
    else pan(dx, dy);

    if (prefersReducedMotion()) render();
  };
  const onPointerUp = () => {
    isDragging = false;
  };
  const onWheel = (e: WheelEvent) => {
    if (!e.altKey) return;
    e.preventDefault();
    zoom(e.deltaY);
    if (prefersReducedMotion()) render();
  };
  const onContextMenu = (e: MouseEvent) => {
    if (!shouldHandle(e)) return;
    if (isDragging && dragMode === "pan") e.preventDefault();
  };

  window.addEventListener("pointerdown", onPointerDown);
  window.addEventListener("pointermove", onPointerMove);
  window.addEventListener("pointerup", onPointerUp);
  window.addEventListener("pointercancel", onPointerUp);
  window.addEventListener("wheel", onWheel, { passive: false });
  window.addEventListener("contextmenu", onContextMenu);

  let animationFrameId = 0;
  const animate = () => {
    animationFrameId = requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    galaxy.rotation.y = elapsed * 0.05;
    const breathe = Math.sin(elapsed * 0.5) * 0.05 + 1;
    galaxy.scale.setScalar(breathe);

    stars.rotation.y = -elapsed * 0.01;
    stars.rotation.x = elapsed * 0.005;

    render();
  };

  if (!prefersReducedMotion()) {
    animate();
  } else {
    render();
  }

  resources = {
    renderer,
    scene,
    camera,
    galaxy,
    stars,
    spriteTexture,
    clock,
    animationFrameId,
    render,
    cleanup: () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("contextmenu", onContextMenu);
      window.removeEventListener("wheel", onWheel);

      scene.remove(galaxy);
      scene.remove(stars);
      galaxy.geometry.dispose();
      galaxy.material.dispose();
      stars.geometry.dispose();
      stars.material.dispose();
      spriteTexture.dispose();

      renderer.dispose();
      renderer.domElement.remove();
    }
  };
});

onBeforeUnmount(() => {
  if (!resources) return;
  resources.cleanup();
  resources = null;
});
</script>

<style scoped>
.universe-bg {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -3;
}
.mount {
  position: absolute;
  inset: 0;
}
</style>

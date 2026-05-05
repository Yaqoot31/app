import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export default function initHeroMatrix(container: HTMLElement) {
  const overlay = document.createElement('div');
  overlay.style.cssText = 'position:absolute;inset:0;pointer-events:none;z-index:10;';

  const accentColor = new THREE.Color('#FF5714');

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.domElement.style.cssText = 'position:absolute;inset:0;z-index:0;width:100%;height:100%;display:block;';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 6;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.5,
    0.1,
    0.8
  );
  composer.addPass(bloomPass);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let INTERSECTED_FACE: THREE.Mesh | null = null;

  const mouse3D = new THREE.Vector3();

  // Grid
  const gridGroup = new THREE.Group();
  scene.add(gridGroup);

  const cellSize = 1;
  const rows = 12;
  const cols = 12;
  const aspect = window.innerWidth / window.innerHeight;

  const geometry = new THREE.BoxGeometry(cellSize, cellSize, 0.05);
  const baseMaterial = new THREE.MeshBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.2,
  });

  const cells: THREE.Mesh[] = [];

  for (let x = -cols / 2; x < cols / 2; x++) {
    for (let y = -rows / 2; y < rows / 2; y++) {
      const mesh = new THREE.Mesh(geometry, baseMaterial.clone());
      mesh.position.set(
        x * cellSize + cellSize / 2,
        (y * cellSize + cellSize / 2) / aspect,
        0
      );
      mesh.userData = {
        baseX: mesh.position.x,
        baseY: mesh.position.y,
      };
      gridGroup.add(mesh);
      cells.push(mesh);
    }
  }

  // Corner accents
  const sphereGeo = new THREE.SphereGeometry(0.1, 16, 16);
  const sphereMat = new THREE.MeshBasicMaterial({ color: accentColor });
  const corners = [
    [5.5, 5.5, 0],
    [5.5, -5.5, 0],
    [-5.5, 5.5, 0],
    [-5.5, -5.5, 0],
  ];
  const cornerMeshes: THREE.Mesh[] = [];
  corners.forEach((pos) => {
    const s = new THREE.Mesh(sphereGeo, sphereMat.clone());
    s.position.set(pos[0], pos[1] / aspect, pos[2]);
    gridGroup.add(s);
    cornerMeshes.push(s);
  });

  // Sweep plane (invisible, for raycasting)
  const sweepPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  scene.add(sweepPlane);

  // Sweep trail
  const maxTrailLength = 50;
  const trailPositions = new Float32Array(maxTrailLength * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(trailPositions, 3)
  );
  const trailMat = new THREE.LineBasicMaterial({
    color: accentColor,
    transparent: true,
    opacity: 0.5,
  });
  const trailLine = new THREE.Line(trailGeo, trailMat);
  scene.add(trailLine);
  const trailHistory: THREE.Vector3[] = [];

  // CRT scanlines overlay
  const scanlines = document.createElement('div');
  scanlines.style.cssText =
    'position:absolute;inset:0;background:repeating-linear-gradient(to bottom, transparent, transparent 2px, rgba(0,0,0,0.15) 2px, rgba(0,0,0,0.15) 4px);pointer-events:none;z-index:10;';
  overlay.appendChild(scanlines);

  // Vignette
  const vignette = document.createElement('div');
  vignette.style.cssText =
    'position:absolute;inset:0;background:radial-gradient(circle, transparent 40%, rgba(0,0,0,0.8) 100%);pointer-events:none;z-index:11;';
  overlay.appendChild(vignette);

  container.appendChild(overlay);

  function onPointerMove(event: PointerEvent) {
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObject(sweepPlane);

    if (intersects.length > 0) {
      const point = intersects[0].point;
      mouse3D.lerp(point, 0.2);

      if (INTERSECTED_FACE) {
        (INTERSECTED_FACE.material as THREE.MeshBasicMaterial).opacity = 0.2;
        INTERSECTED_FACE.scale.setScalar(1);
        INTERSECTED_FACE = null;
      }
    } else {
      mouse3D.lerp(new THREE.Vector3(0, 0, 0), 0.1);
      if (INTERSECTED_FACE) {
        (INTERSECTED_FACE.material as THREE.MeshBasicMaterial).opacity = 0.2;
        INTERSECTED_FACE.scale.setScalar(1);
        INTERSECTED_FACE = null;
      }
    }
  }

  window.addEventListener('pointermove', onPointerMove);

  let animId: number;

  function animate() {
    animId = requestAnimationFrame(animate);

    const time = performance.now() * 0.001;

    // Cell interaction
    cells.forEach((cell) => {
      const dx = cell.position.x - mouse3D.x;
      const dy = cell.position.y - mouse3D.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const mat = cell.material as THREE.MeshBasicMaterial;

      if (dist < 2) {
        const targetScale = 1.5;
        const targetOpacity = 0.8;
        cell.scale.x = THREE.MathUtils.lerp(cell.scale.x, targetScale, 0.1);
        cell.scale.y = THREE.MathUtils.lerp(cell.scale.y, targetScale, 0.1);
        cell.scale.z = THREE.MathUtils.lerp(cell.scale.z, targetScale, 0.1);
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.1);
      } else {
        cell.scale.x = THREE.MathUtils.lerp(cell.scale.x, 1, 0.1);
        cell.scale.y = THREE.MathUtils.lerp(cell.scale.y, 1, 0.1);
        cell.scale.z = THREE.MathUtils.lerp(cell.scale.z, 1, 0.1);
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, 0.2, 0.1);
      }
    });

    // Trail
    if (mouse3D.lengthSq() > 0) {
      trailHistory.push(mouse3D.clone());
      if (trailHistory.length > maxTrailLength) {
        trailHistory.shift();
      }
    }

    const positions = trailLine.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < maxTrailLength; i++) {
      if (i < trailHistory.length) {
        const t = trailHistory[i];
        positions[i * 3] = t.x;
        positions[i * 3 + 1] = t.y;
        positions[i * 3 + 2] = t.z;
      } else {
        positions[i * 3] = 0;
        positions[i * 3 + 1] = 0;
        positions[i * 3 + 2] = 0;
      }
    }
    trailLine.geometry.attributes.position.needsUpdate = true;

    // Corner accents
    cornerMeshes.forEach((s) => {
      s.scale.setScalar(1 + Math.sin(time * 5) * 0.2);
    });

    composer.render();
  }

  animate();

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  }

  window.addEventListener('resize', onResize);

  return function cleanup() {
    cancelAnimationFrame(animId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('resize', onResize);
    renderer.dispose();
    composer.dispose();
    geometry.dispose();
    baseMaterial.dispose();
    sphereGeo.dispose();
    sphereMat.dispose();
    trailGeo.dispose();
    trailMat.dispose();
    if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
    if (renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };
}

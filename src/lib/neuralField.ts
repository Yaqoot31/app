import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export default function initNeuralField(container: HTMLElement) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.domElement.style.cssText = 'position:absolute;inset:0;z-index:0;width:100%;height:100%;display:block;';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  camera.position.z = 50;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(container.clientWidth, container.clientHeight),
    0.8,
    0,
    0.9
  );
  composer.addPass(bloomPass);

  // Particles
  const particleCount = 400;
  const particlesGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const velocities: { x: number; y: number; z: number }[] = [];
  const orbitalSpeeds: number[] = [];
  const layeredDepths: number[] = [];

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
    velocities.push({
      x: (Math.random() - 0.5) * 0.02,
      y: (Math.random() - 0.5) * 0.02,
      z: (Math.random() - 0.5) * 0.02,
    });
    orbitalSpeeds[i] = Math.random() * 0.005 + 0.001;
    layeredDepths[i] = Math.random();
  }

  particlesGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
  );

  const particlesMaterial = new THREE.PointsMaterial({
    color: '#FF5714',
    size: 0.5,
    transparent: true,
    blending: THREE.AdditiveBlending,
  });

  const particles = new THREE.Points(particlesGeo, particlesMaterial);
  scene.add(particles);

  // Connection lines
  const maxConnections = 2000;
  const lineGeo = new THREE.BufferGeometry();
  const linePositions = new Float32Array(maxConnections * 6);
  const lineOpacities = new Float32Array(maxConnections * 2);
  const lineColors = new Float32Array(maxConnections * 6);

  lineGeo.setAttribute(
    'position',
    new THREE.BufferAttribute(linePositions, 3)
  );
  lineGeo.setAttribute(
    'opacity',
    new THREE.BufferAttribute(lineOpacities, 1)
  );
  lineGeo.setAttribute(
    'color',
    new THREE.BufferAttribute(lineColors, 3)
  );

  const lineMaterial = new THREE.ShaderMaterial({
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    vertexColors: true,
    uniforms: {},
    vertexShader: `
      attribute float opacity;
      varying float vOpacity;
      varying vec3 vColor;
      void main() {
        vOpacity = opacity;
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying float vOpacity;
      varying vec3 vColor;
      void main() {
        gl_FragColor = vec4(vColor, vOpacity * 0.5);
      }
    `,
  });

  const lines = new THREE.LineSegments(lineGeo, lineMaterial);
  scene.add(lines);

  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;

  function onMouseMove(event: MouseEvent) {
    const rect = container.getBoundingClientRect();
    mouseX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    mouseY = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }
  container.addEventListener('mousemove', onMouseMove);

  let animId: number;

  function animate() {
    animId = requestAnimationFrame(animate);
    const time = performance.now() * 0.001;

    // Camera subtle follow
    camera.rotation.x = THREE.MathUtils.lerp(
      camera.rotation.x,
      mouseY * 0.05,
      0.05
    );
    camera.rotation.y = THREE.MathUtils.lerp(
      camera.rotation.y,
      mouseX * 0.05,
      0.05
    );

    // Update particles
    const posArray = particles.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < particleCount; i++) {
      posArray[i * 3] += velocities[i].x;
      posArray[i * 3 + 1] += velocities[i].y;
      posArray[i * 3 + 2] += velocities[i].z;

      // Orbital offset
      const speed = orbitalSpeeds[i];
      posArray[i * 3] += Math.sin(time * speed * 100) * 0.01;
      posArray[i * 3 + 1] += Math.cos(time * speed * 100) * 0.01;

      // Wrap around
      if (Math.abs(posArray[i * 3]) > 50) velocities[i].x *= -1;
      if (Math.abs(posArray[i * 3 + 1]) > 50) velocities[i].y *= -1;
      if (Math.abs(posArray[i * 3 + 2]) > 25) velocities[i].z *= -1;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    // Connection lines
    const linePos = lines.geometry.attributes.position.array as Float32Array;
    const lineOp = lines.geometry.attributes.opacity.array as Float32Array;
    const lineCol = lines.geometry.attributes.color.array as Float32Array;
    let lineIdx = 0;
    const connectionDistance = 8;

    for (let i = 0; i < Math.min(particleCount, 100); i++) {
      for (let j = i + 1; j < particleCount; j++) {
        const dx = posArray[i * 3] - posArray[j * 3];
        const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
        const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionDistance && lineIdx < maxConnections) {
          const opacity = (connectionDistance - dist) / connectionDistance;

          linePos[lineIdx * 6] = posArray[i * 3];
          linePos[lineIdx * 6 + 1] = posArray[i * 3 + 1];
          linePos[lineIdx * 6 + 2] = posArray[i * 3 + 2];
          linePos[lineIdx * 6 + 3] = posArray[j * 3];
          linePos[lineIdx * 6 + 4] = posArray[j * 3 + 1];
          linePos[lineIdx * 6 + 5] = posArray[j * 3 + 2];

          lineOp[lineIdx * 2] = opacity;
          lineOp[lineIdx * 2 + 1] = opacity;

          // Orange and green blend
          const blend = Math.random();
          lineCol[lineIdx * 6] = blend * (255 / 255) + (1 - blend) * (8 / 255);
          lineCol[lineIdx * 6 + 1] = blend * (87 / 255) + (1 - blend) * (160 / 255);
          lineCol[lineIdx * 6 + 2] = blend * (20 / 255) + (1 - blend) * (69 / 255);
          lineCol[lineIdx * 6 + 3] = lineCol[lineIdx * 6];
          lineCol[lineIdx * 6 + 4] = lineCol[lineIdx * 6 + 1];
          lineCol[lineIdx * 6 + 5] = lineCol[lineIdx * 6 + 2];

          lineIdx++;
        }
      }
    }

    // Zero out remaining lines
    for (let k = lineIdx; k < maxConnections; k++) {
      linePos[k * 6] = 0;
      linePos[k * 6 + 1] = 0;
      linePos[k * 6 + 2] = 0;
      linePos[k * 6 + 3] = 0;
      linePos[k * 6 + 4] = 0;
      linePos[k * 6 + 5] = 0;
      lineOp[k * 2] = 0;
      lineOp[k * 2 + 1] = 0;
    }

    lines.geometry.attributes.position.needsUpdate = true;
    lines.geometry.attributes.opacity.needsUpdate = true;
    lines.geometry.attributes.color.needsUpdate = true;

    composer.render();
  }

  animate();

  function onResize() {
    const w = container.clientWidth;
    const h = container.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    composer.setSize(w, h);
  }

  window.addEventListener('resize', onResize);

  return function cleanup() {
    cancelAnimationFrame(animId);
    window.removeEventListener('resize', onResize);
    container.removeEventListener('mousemove', onMouseMove);
    renderer.dispose();
    composer.dispose();
    particlesGeo.dispose();
    particlesMaterial.dispose();
    lineGeo.dispose();
    lineMaterial.dispose();
    if (renderer.domElement.parentNode) {
      renderer.domElement.parentNode.removeChild(renderer.domElement);
    }
  };
}

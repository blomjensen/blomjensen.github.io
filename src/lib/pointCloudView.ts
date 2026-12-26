import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  Spherical,
  TOUCH,
  Vector3,
  WebGLRenderer,
} from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// File layout is described in scripts/pack-point-cloud.mjs.
const HEADER_BYTES = 20;
const VALUES_PER_POINT = 3;
// Average brightness of the terrain from the starting view, 0 to 1.
const LIGHT = 0.42;
const LOWEST_VIEW = Math.PI * 0.49;

const vertexShader = /* glsl */ `
  uniform vec3 extent;
  uniform float homeDistance;
  uniform float brightness;
  uniform float baseSize;
  attribute vec3 cloud;
  varying float light;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4((cloud - 0.5) * extent, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    // Base size from the starting view, growing as the visitor moves in
    // and dimming as they move out and the points crowd together.
    float closeness = homeDistance / -viewPosition.z;
    gl_PointSize = baseSize * clamp(closeness, 1.0, 4.0);
    light = brightness * min(1.0, closeness * closeness);
  }
`;

const fragmentShader = /* glsl */ `
  varying float light;

  void main() {
    gl_FragColor = vec4(vec3(0.91, 0.92, 0.89) * light, 1.0);
  }
`;

export type PointCloudView = {
  rotate: (radians: number) => void;
  zoom: (factor: number) => void;
  reset: () => void;
  /** Filling the window, a plain wheel and any one-finger drag move the terrain. */
  setExpanded: (expanded: boolean) => void;
  dispose: () => void;
};

function readPointCloud(buffer: ArrayBuffer) {
  const header = new DataView(buffer);
  const isPointCloud =
    buffer.byteLength > HEADER_BYTES && header.getUint32(0, false) === 0x50545331; // "PTS1"
  if (!isPointCloud) throw new Error('Not a point cloud file');

  const count = header.getUint32(4, true);
  if (buffer.byteLength !== HEADER_BYTES + count * VALUES_PER_POINT * 2) {
    throw new Error('Incomplete point cloud file');
  }
  return {
    extent: new Vector3(
      header.getFloat32(8, true),
      header.getFloat32(12, true),
      header.getFloat32(16, true),
    ),
    values: new Uint16Array(buffer, HEADER_BYTES, count * VALUES_PER_POINT),
  };
}

// Rejects if the file, WebGL or the abort signal stops it. onLost runs if the
// browser takes the WebGL context away later, which phones do under pressure.
export async function mountPointCloud(
  host: HTMLElement,
  { src, signal, onLost }: { src: string; signal: AbortSignal; onLost: () => void },
): Promise<PointCloudView> {
  const response = await fetch(src, { signal });
  if (!response.ok) throw new Error(`Point cloud request failed: ${response.status}`);
  const { extent, values } = readPointCloud(await response.arrayBuffer());
  signal.throwIfAborted();

  const renderer = new WebGLRenderer({ antialias: false, powerPreference: 'low-power' });
  renderer.setClearColor(0x090b0a, 1);
  const canvas = renderer.domElement;

  const geometry = new BufferGeometry();
  geometry.setAttribute('cloud', new BufferAttribute(values, VALUES_PER_POINT, true));
  geometry.setDrawRange(0, values.length / VALUES_PER_POINT);
  const material = new ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms: {
      extent: { value: extent },
      brightness: { value: 1 },
      baseSize: { value: 1 },
      homeDistance: { value: 1 },
    },
    // Adding light where points overlap gives the see-through look of the
    // still image, and needs no sorting.
    blending: AdditiveBlending,
    depthTest: false,
    depthWrite: false,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  // Most of the terrain lies low in its box, so lift it to the middle of the frame.
  points.position.y = extent.y * 0.15;
  const scene = new Scene();
  scene.add(points);

  const radius = extent.length() / 2;
  const camera = new PerspectiveCamera(38, 1, radius / 100, radius * 40);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  controls.enablePan = false;
  controls.minDistance = radius * 0.4;
  controls.maxPolarAngle = LOWEST_VIEW;
  // One finger sideways turns the terrain and one finger up or down still
  // scrolls the page. Two fingers zoom and tilt.
  controls.touches = { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE };
  canvas.style.touchAction = 'pan-y';

  // Draw only when something changed, so an idle viewer costs no battery.
  let frame = 0;
  const draw = () => {
    frame = 0;
    controls.update(); // emits "change" while damping, which asks for the next frame
    renderer.render(scene, camera);
  };
  const requestDraw = () => {
    if (!frame) frame = window.requestAnimationFrame(draw);
  };
  controls.addEventListener('change', requestDraw);

  let homeDistance = 0;

  // Start above the fjord, looking west and slightly north at the slope.
  const reset = () => {
    camera.position.setFromSphericalCoords(homeDistance, Math.PI * 0.33, Math.PI * 0.38);
    requestDraw();
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = host;
    if (!width || !height) return;
    const pixelRatio = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(width, height);
    // Overlapping points add up, so give each one less light when many share
    // few pixels, and make them larger when there are pixels to spare. The
    // terrain covers roughly 0.42 x the shorter side squared.
    const shortSide = Math.min(width, height) * pixelRatio;
    const pixelsPerPoint = (0.42 * shortSide ** 2) / geometry.drawRange.count;
    const baseSize = Math.max(1, Math.sqrt(pixelsPerPoint));
    material.uniforms.baseSize.value = baseSize;
    material.uniforms.brightness.value = (LIGHT * pixelsPerPoint) / baseSize ** 2;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Stand closer in wide frames and further back in narrow ones, and
    // keep the visitor's angle and zoom when the frame changes shape.
    const previous = homeDistance;
    homeDistance = (radius * 2.6) / Math.min(1.25, camera.aspect);
    material.uniforms.homeDistance.value = homeDistance;
    controls.maxDistance = homeDistance * 2;
    if (previous) camera.position.multiplyScalar(homeDistance / previous);
    requestDraw();
  };

  // A plain wheel scrolls the page. Ctrl or cmd with the wheel, which is also
  // what a trackpad pinch sends, zooms the terrain.
  let isExpanded = false;
  const passWheelToPage = (event: WheelEvent) => {
    if (!isExpanded && !event.ctrlKey && !event.metaKey) event.stopPropagation();
  };

  host.addEventListener('wheel', passWheelToPage, { capture: true, passive: true });
  canvas.addEventListener('webglcontextlost', onLost);
  host.appendChild(canvas);
  resize();
  reset();
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);

  const orbit = new Spherical();
  const moveCamera = (change: (orbit: Spherical) => void) => {
    orbit.setFromVector3(camera.position);
    change(orbit);
    camera.position.setFromSpherical(orbit);
    requestDraw();
  };

  return {
    rotate: (radians) => moveCamera((view) => { view.theta += radians; }),
    zoom: (factor) =>
      moveCamera((view) => {
        view.radius = Math.min(controls.maxDistance, Math.max(controls.minDistance, view.radius / factor));
      }),
    reset,
    setExpanded: (expanded) => {
      isExpanded = expanded;
      canvas.style.touchAction = expanded ? 'none' : 'pan-y';
    },
    dispose: () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      host.removeEventListener('wheel', passWheelToPage, { capture: true });
      canvas.removeEventListener('webglcontextlost', onLost);
      controls.removeEventListener('change', requestDraw);
      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}

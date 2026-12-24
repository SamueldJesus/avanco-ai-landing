import {
  Scene,
  PerspectiveCamera,
  WebGLRenderer,
  Mesh,
  MeshStandardMaterial,
  Shape,
  ExtrudeGeometry,
  Group,
  DirectionalLight,
  HemisphereLight,
  BoxGeometry,
  PlaneGeometry,
  ShadowMaterial,
  PCFShadowMap,
  MathUtils,
} from "three";

// Local units match the HTML display. The front glass sits on z=0.
export function createDevice(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.setSize(440, 706, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  const scene = new Scene();
  const camera = new PerspectiveCamera(
    (2 * Math.atan(353 / 1800) * 180) / Math.PI,
    440 / 706,
    10,
    2150,
  );
  camera.position.z = 1800;
  const frame = new Group();
  scene.add(frame);
  const chrome = new MeshStandardMaterial({
    color: 0xb0b5ae,
    metalness: 0.68,
    roughness: 0.25,
  });
  const black = new MeshStandardMaterial({
    color: 0x161816,
    metalness: 0.24,
    roughness: 0.39,
  });
  const edge = new MeshStandardMaterial({
    color: 0x585957,
    metalness: 0.58,
    roughness: 0.4,
  });

  function rim(
    w: number,
    h: number,
    r: number,
    depth: number,
    z: number,
    mat: MeshStandardMaterial,
  ) {
    const s = new Shape(),
      x = w / 2,
      y = h / 2;
    s.moveTo(x - r, -y);
    s.absarc(x - r, -y + r, r, -Math.PI / 2, 0, false);
    s.absarc(x - r, y - r, r, 0, Math.PI / 2, false);
    s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI, false);
    s.absarc(-x + r, -y + r, r, Math.PI, 1.5 * Math.PI, false);
    s.closePath();
    const geo = new ExtrudeGeometry(s, {
      depth,
      bevelSize: 1.6,
      bevelThickness: 1.6,
      bevelSegments: 5,
      curveSegments: 16,
    });
    const mesh = new Mesh(geo, mat);
    mesh.position.z = z - depth;
    mesh.castShadow = true;
    frame.add(mesh);
  }
  rim(296, 596, 48, 27, -5, edge);
  rim(295, 595, 48, 2, -3, chrome);
  rim(291, 591, 46, 1, -1.8, black);
  for (const [x, y, h] of [
    [150, 64, 76],
    [-150, 161, 28],
    [-150, 98, 47],
    [-150, 36, 47],
  ]) {
    const key = new Mesh(new BoxGeometry(5, h, 9), chrome);
    key.position.set(x, y, -17);
    frame.add(key);
  }

  const key = new DirectionalLight(0xfffdf3, 3.4);
  key.position.set(-210, 400, 570);
  key.castShadow = true;
  key.shadow.mapSize.set(512, 512);
  Object.assign(key.shadow.camera, {
    left: -370,
    right: 370,
    top: 370,
    bottom: -370,
    near: 10,
    far: 1200,
  });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.radius = 9;
  const fill = new DirectionalLight(0xe1ffe0, 2.3);
  fill.position.set(300, 50, 120);
  const shadow = new Mesh(
    new PlaneGeometry(700, 850),
    new ShadowMaterial({ opacity: 0.065 }),
  );
  shadow.position.z = -66;
  shadow.receiveShadow = true;
  scene.add(shadow, key, fill, new HemisphereLight(0xffffff, 0xc3cfca, 2.5));

  const draw = (rx: number, ry: number) => {
    frame.rotation.set(
      MathUtils.degToRad(-rx),
      MathUtils.degToRad(ry),
      MathUtils.degToRad(8),
      "ZXY",
    );
    renderer.render(scene, camera);
  };
  const dispose = () => {
    scene.traverse((obj) => {
      if (obj instanceof Mesh) obj.geometry.dispose();
    });
    [edge, black, chrome, shadow.material].forEach((m) => m.dispose());
    key.shadow.dispose();
    renderer.dispose();
  };
  return { draw, dispose };
}

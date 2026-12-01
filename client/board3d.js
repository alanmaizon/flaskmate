import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const files = "abcdefgh";
const xyz = (square) => [
  files.indexOf(square[0]) - 3.5,
  4.5 - Number(square[1]),
];
const standard = (color, roughness = 0.38) =>
  new T.MeshStandardMaterial({ color, roughness });
const turn = (points) =>
  new T.LatheGeometry(
    points.map(([r, y]) => new T.Vector2(r, y)),
    48,
  );
const base = [
  [0, 0],
  [0.28, 0],
  [0.32, 0.035],
  [0.325, 0.075],
  [0.314, 0.105],
  [0.295, 0.118],
  [0.285, 0.14],
  [0.293, 0.155],
  [0.286, 0.18],
  [0.25, 0.197],
  [0.23, 0.215],
];
const bodies = {
  p: [
    [0.21, 0.23],
    [0.153, 0.275],
    [0.127, 0.36],
    [0.12, 0.425],
    [0.16, 0.44],
    [0.17, 0.47],
    [0.15, 0.495],
    [0.09, 0.51],
    [0, 0.52],
  ],
  r: [
    [0.215, 0.24],
    [0.197, 0.32],
    [0.175, 0.59],
    [0.21, 0.605],
    [0.22, 0.64],
    [0.235, 0.66],
    [0.255, 0.73],
    [0.25, 0.79],
    [0, 0.79],
  ],
  n: [
    [0.21, 0.24],
    [0.19, 0.28],
    [0.22, 0.3],
    [0.22, 0.34],
    [0, 0.35],
  ],
  b: [
    [0.22, 0.245],
    [0.152, 0.3],
    [0.12, 0.42],
    [0.112, 0.57],
    [0.195, 0.6],
    [0.205, 0.64],
    [0.16, 0.66],
    [0.17, 0.69],
    [0.14, 0.72],
    [0, 0.73],
  ],
  q: [
    [0.22, 0.24],
    [0.165, 0.31],
    [0.128, 0.48],
    [0.122, 0.69],
    [0.21, 0.71],
    [0.225, 0.75],
    [0.19, 0.78],
    [0.155, 0.8],
    [0.14, 0.84],
    [0.186, 0.97],
    [0.205, 1],
    [0.2, 1.025],
    [0.12, 1.03],
    [0, 1.05],
  ],
  k: [
    [0.225, 0.24],
    [0.16, 0.32],
    [0.125, 0.48],
    [0.12, 0.73],
    [0.21, 0.755],
    [0.225, 0.79],
    [0.18, 0.815],
    [0.15, 0.84],
    [0.14, 0.88],
    [0.17, 0.94],
    [0.195, 0.98],
    [0.195, 1.02],
    [0.16, 1.04],
    [0, 1.065],
  ],
};
function meshes() {
  const shape = new T.Shape();
  shape.moveTo(-0.22, 0);
  shape.bezierCurveTo(-0.26, 0.19, -0.27, 0.39, -0.15, 0.53);
  shape.lineTo(-0.09, 0.67);
  shape.lineTo(-0.035, 0.59);
  shape.lineTo(0.055, 0.65);
  shape.lineTo(0.08, 0.54);
  shape.bezierCurveTo(0.12, 0.48, 0.22, 0.38, 0.29, 0.34);
  shape.lineTo(0.29, 0.265);
  shape.lineTo(0.21, 0.22);
  shape.lineTo(0.075, 0.266);
  shape.lineTo(0.01, 0.25);
  shape.bezierCurveTo(-0.025, 0.18, 0.08, 0.105, 0.15, 0);
  shape.closePath();
  const head = new T.ExtrudeGeometry(shape, {
    depth: 0.15,
    bevelEnabled: true,
    bevelThickness: 0.038,
    bevelSize: 0.034,
    bevelSegments: 4,
    steps: 1,
  });
  head.translate(0, 0, -0.075);
  const ball = new T.SphereGeometry(1, 28, 20),
    box = new T.BoxGeometry(1, 1, 1);
  const forms = {};
  for (const [type, body] of Object.entries(bodies))
    forms[type] = turn([...base, ...body]);
  const bishopTop = turn([
    [0, 0],
    [0.115, 0],
    [0.166, 0.06],
    [0.173, 0.12],
    [0.15, 0.19],
    [0.094, 0.265],
    [0.028, 0.326],
    [0, 0.34],
  ]);
  const pieces = {};
  for (const color of ["w", "b"]) {
    const mat = standard(color === "w" ? "#e5cda6" : "#292925", 0.34);
    for (const type of Object.keys(bodies)) {
      const group = new T.Group();
      function part(geometry, position, scale = [1, 1, 1], angle = 0) {
        const mesh = new T.Mesh(geometry, mat);
        mesh.position.set(...position);
        mesh.scale.set(...scale);
        mesh.rotation.y = angle;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        group.add(mesh);
        return mesh;
      }
      part(forms[type], [0, 0, 0]);
      if (type === "p") part(ball, [0, 0.64, 0], [0.17, 0.175, 0.17]);
      if (type === "r")
        for (let i = 0; i < 6; i++) {
          const a = (i * Math.PI) / 3;
          part(
            box,
            [0.185 * Math.sin(a), 0.833, 0.185 * Math.cos(a)],
            [0.14, 0.117, 0.11],
            a,
          );
        }
      if (type === "b") {
        part(bishopTop, [0, 0.705, 0]);
        part(ball, [0, 1.065, 0], [0.052, 0.065, 0.052]);
        const groove = part(box, [0.031, 0.917, 0.121], [0.029, 0.16, 0.028]);
        groove.rotation.z = -0.42;
        groove.material = standard(color === "w" ? "#9c8b69" : "#151611");
      }
      if (type === "n") {
        const facing = color === "w" ? 0.47 : Math.PI + 0.47;
        const neck = part(head, [0, 0.35, 0], [1.08, 1.08, 1.08], facing);
        for (const z of [-0.104, 0.104]) {
          const eye = new T.Mesh(ball, mat);
          eye.position.set(0.03, 0.46, z);
          eye.scale.set(0.027, 0.027, 0.014);
          neck.add(eye);
        }
      }
      if (type === "q") {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          part(
            ball,
            [0.17 * Math.sin(a), 1.054, 0.17 * Math.cos(a)],
            [0.043, 0.065, 0.043],
          );
        }
        part(ball, [0, 1.08, 0], [0.083, 0.095, 0.083]);
      }
      if (type === "k") {
        part(box, [0, 1.173, 0], [0.078, 0.28, 0.085]);
        part(box, [0, 1.204, 0], [0.218, 0.072, 0.088]);
      }
      group.scale.setScalar(type === "p" ? 0.87 : 1.04);
      pieces[color + type] = group;
    }
  }
  return pieces;
}

// A subtle longitudinal grain keeps the board legible under all three finishes.
function woodGrain() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  const pixels = ctx.createImageData(256, 256);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 256; x++) {
      const i = 4 * (y * 256 + x);
      const grain =
        242 +
        4 * Math.sin(y * 0.62 + 1.4 * Math.sin(x * 0.019)) +
        3 * Math.sin(y * 2.7 + 0.8 * Math.cos(x * 0.04)) +
        3 * Math.cos((y * 117 + x * 43) * 0.72);
      pixels.data.set([grain, grain, grain, 255], i);
    }
  ctx.putImageData(pixels, 0, 0);
  const texture = new T.CanvasTexture(c);
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}
export function createBoard(
  container,
  { onSelect, canDrag, startDrag, drop, onFailure },
) {
  const renderer = new T.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.92;
  container.append(renderer.domElement);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-6, 6, 5, -5, 0.1, 80);
  const studio = new RoomEnvironment(),
    env = new T.PMREMGenerator(renderer);
  const lighting = env.fromScene(studio, 0.035);
  scene.environment = lighting.texture;
  scene.environmentIntensity = 0.6;
  studio.dispose();
  env.dispose();
  const sun = new T.DirectionalLight("#fff0d6", 2.45);
  sun.position.set(-5, 10, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, {
    left: -7,
    right: 7,
    top: 7,
    bottom: -7,
    near: 0.1,
    far: 30,
  });
  sun.shadow.normalBias = 0.012;
  sun.shadow.bias = -0.00015;
  scene.add(sun);
  scene.add(new T.HemisphereLight("#fff3dd", "#7c6e51", 0.7));
  function box(w, h, d, y, material) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), material);
    m.position.y = y;
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  }
  box(8.82, 0.22, 8.82, -0.19, standard("#2b3029"));
  box(8.91, 0.068, 8.91, -0.085, standard("#78654c"));
  const rim = standard("#364235");
  box(8.84, 0.1, 8.84, -0.045, rim);
  const shadeCanvas = document.createElement("canvas");
  shadeCanvas.width = shadeCanvas.height = 128;
  const shadeCtx = shadeCanvas.getContext("2d"),
    gradient = shadeCtx.createRadialGradient(64, 64, 5, 64, 64, 64);
  gradient.addColorStop(0, "rgba(28,16,5,.55)");
  gradient.addColorStop(0.63, "rgba(28,16,5,.34)");
  gradient.addColorStop(1, "rgba(28,16,5,0)");
  shadeCtx.fillStyle = gradient;
  shadeCtx.fillRect(0, 0, 128, 128);
  const contactMat = new T.MeshBasicMaterial({
    map: new T.CanvasTexture(shadeCanvas),
    transparent: true,
    depthWrite: false,
  });
  const contact = new T.Mesh(new T.PlaneGeometry(0.96, 0.96), contactMat);
  contact.rotation.x = -Math.PI / 2;
  const shadow = new T.Mesh(
    new T.PlaneGeometry(200, 200),
    new T.ShadowMaterial({ opacity: 0.31 }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -0.306;
  shadow.receiveShadow = true;
  scene.add(shadow);
  const grain = woodGrain(),
    light = standard("#e7d7b6"),
    dark = standard("#52694e");
  light.map = dark.map = grain;
  const tile = new T.BoxGeometry(1, 0.045, 1),
    pieces = meshes(),
    targets = [],
    tileCenters = {};
  for (let r = 0; r < 8; r++)
    for (let f = 0; f < 8; f++) {
      const square = files[f] + (8 - r),
        m = new T.Mesh(tile, (r + f) % 2 ? dark : light);
      m.position.set(f - 3.5, 0.025, r - 3.5);
      m.receiveShadow = true;
      m.userData.square = square;
      scene.add(m);
      targets.push(m);
      tileCenters[square] = m.position;
    }
  const labelCanvas = document.createElement("canvas");
  labelCanvas.width = 1024;
  labelCanvas.height = 1024;
  const ctx = labelCanvas.getContext("2d");
  ctx.fillStyle = "#efe4c8";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "600 17px sans-serif";
  for (let i = 0; i < 8; i++) {
    const p = ((0.42 + i + 0.5) / 8.84) * 1024;
    ctx.fillText(files[i].toUpperCase(), p, 1001);
    ctx.fillText(String(8 - i), 23, p);
    ctx.save();
    ctx.translate(p, 23);
    ctx.rotate(Math.PI);
    ctx.fillText(files[i].toUpperCase(), 0, 0);
    ctx.restore();
    ctx.save();
    ctx.translate(1001, p);
    ctx.rotate(Math.PI);
    ctx.fillText(String(8 - i), 0, 0);
    ctx.restore();
  }
  const labels = new T.Mesh(
    new T.PlaneGeometry(8.84, 8.84),
    new T.MeshBasicMaterial({
      map: new T.CanvasTexture(labelCanvas),
      transparent: true,
      depthWrite: false,
    }),
  );
  labels.rotation.x = -Math.PI / 2;
  labels.position.y = 0.008;
  scene.add(labels);
  const men = new T.Group(),
    marks = new T.Group();
  scene.add(men, marks);
  const dot = new T.CircleGeometry(0.15, 32),
    ring = new T.RingGeometry(0.39, 0.46, 48),
    selection = new T.PlaneGeometry(0.96, 0.96);
  const gold = new T.MeshBasicMaterial({
    color: "#f9ba48",
    transparent: true,
    opacity: 0.87,
  });
  const checkMat = new T.MeshBasicMaterial({ color: "#de6955" });
  const lastMat = new T.MeshBasicMaterial({
    color: "#efbe6b",
    transparent: true,
    opacity: 0.37,
  });
  let azimuth = 0.36,
    elevation = 0.66,
    active = true;
  const draw = () => {
    if (active && container.clientWidth) renderer.render(scene, camera);
  };
  function resize() {
    const w = container.clientWidth,
      h = container.clientHeight;
    if (!w || !h) return;
    const narrow = w < 540,
      ratio = w / h;
    camera.position.set(
      17 * Math.sin(azimuth) * Math.cos(elevation),
      17 * Math.sin(elevation),
      17 * Math.cos(azimuth) * Math.cos(elevation),
    );
    camera.lookAt(0, 0.35, 0);
    camera.updateMatrixWorld();
    // Fit the board's silhouette at every angle, leaving space for the table controls.
    let halfW = 0,
      halfH = 0;
    for (const x of [-4.47, 4.47])
      for (const z of [-4.47, 4.47])
        for (const y of [-0.32, 1.38]) {
          const v = new T.Vector3(x, y, z).applyMatrix4(
            camera.matrixWorldInverse,
          );
          halfW = Math.max(halfW, Math.abs(v.x));
          halfH = Math.max(halfH, Math.abs(v.y));
        }
    const half = Math.max(
      halfW / ratio / (narrow ? 0.94 : 0.92),
      halfH / (narrow ? 0.76 : 0.88),
    );
    Object.assign(camera, {
      left: -half * ratio,
      right: half * ratio,
      top: half,
      bottom: -half,
    });
    camera.updateProjectionMatrix();
    if (
      renderer.domElement.clientWidth !== w ||
      renderer.domElement.clientHeight !== h ||
      renderer.domElement.width !== Math.floor(w * renderer.getPixelRatio()) ||
      renderer.domElement.height !== Math.floor(h * renderer.getPixelRatio())
    )
      renderer.setSize(w, h, false);
    draw();
  }
  new ResizeObserver(resize).observe(container);
  function marker(square, geometry, mat, height) {
    const m = new T.Mesh(geometry, mat),
      [x, z] = xyz(square);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, height, z);
    marks.add(m);
  }
  const ray = new T.Raycaster();
  function pick(e, squaresOnly = false) {
    const rect = container.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        (-(e.clientY - rect.top) / rect.height) * 2 + 1,
      ),
      camera,
    );
    const hit = ray.intersectObjects(
      squaresOnly ? targets : [...targets, ...men.children],
      true,
    )[0];
    if (!hit) return;
    let obj = hit.object;
    while (obj && !obj.userData.square) obj = obj.parent;
    return obj?.userData.square;
  }
  let pointer = null;
  let dragged = null;
  function restorePiece() {
    if (!dragged) return;
    const square = tileCenters[dragged.userData.square];
    dragged.position.set(square.x, 0.052, square.z);
    dragged = null;
    draw();
  }
  container.onpointerdown = (e) => {
    if (e.button !== 0 || pointer) return;
    const square = pick(e);
    pointer = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      a: azimuth,
      t: elevation,
      from: square && canDrag(square) ? square : null,
      moved: false,
    };
    container.setPointerCapture(e.pointerId);
  };
  container.onpointermove = (e) => {
    if (!pointer || e.pointerId !== pointer.id) return;
    const dx = e.clientX - pointer.x,
      dy = e.clientY - pointer.y;
    if (!pointer.moved) {
      if (Math.hypot(dx, dy) <= 5) return;
      pointer.moved = true;
      if (pointer.from) {
        startDrag(pointer.from);
        dragged = men.children.find(
          (m) => m.isGroup && m.userData.square === pointer.from,
        );
      }
    }
    if (pointer.from) {
      const square = pick(e, true);
      if (dragged && square) {
        const p = tileCenters[square];
        dragged.position.set(p.x, 0.28, p.z);
        draw();
      }
    } else {
      azimuth = pointer.a - dx * 0.009;
      elevation = Math.max(0.38, Math.min(1.38, pointer.t + dy * 0.007));
      resize();
    }
  };
  container.onlostpointercapture = container.onpointercancel = () => {
    pointer = null;
    restorePiece();
  };
  container.onpointerup = (e) => {
    if (!pointer || e.pointerId !== pointer.id) return;
    const { from, moved } = pointer;
    pointer = null;
    restorePiece();
    const square = pick(e, !!from && moved);
    if (!square) return;
    if (!moved) onSelect(square);
    else if (from && from !== square) drop(from, square);
  };
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    active = false;
    onFailure();
  });
  return {
    render(game, selected, legal, last, finish, checkedKing) {
      light.color.set(finish.light);
      dark.color.set(finish.tile);
      rim.color.set(finish.rim);
      men.clear();
      marks.clear();
      for (const row of game.board())
        for (const piece of row)
          if (piece) {
            const m = pieces[piece.color + piece.type].clone();
            const p = tileCenters[piece.square];
            m.position.set(p.x, 0.052, p.z);
            m.userData.square = piece.square;
            men.add(m);
            const shade = contact.clone();
            shade.position.set(p.x, 0.056, p.z);
            shade.userData.square = piece.square;
            men.add(shade);
          }
      if (last)
        for (const sq of [last.from, last.to])
          marker(sq, selection, lastMat, 0.051);
      if (checkedKing) marker(checkedKing, ring, checkMat, 0.058);
      if (selected) marker(selected, selection, gold, 0.054);
      for (const sq of legal)
        marker(sq, game.get(sq) ? ring : dot, gold, 0.057);
      resize();
    },
    flip(black) {
      azimuth = 0.36 + (black ? Math.PI : 0);
      resize();
    },
    show(visible) {
      active = visible;
      if (visible) resize();
    },
  };
}

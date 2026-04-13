// =============================================
// THE PHILOSOPHER'S FORGE — GAME ENGINE
// Quy Luật Lượng - Chất (Quantity-Quality Law)
// Three.js 3D Interactive Game
// =============================================

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { AudioEngine } from './audio.js';
import { QUIZ_LEVELS } from './quiz-data.js';

// =============================================
// EXPERIMENT DATA
// =============================================
const EXPERIMENTS = [
  {
    id: 'water_steam',
    name: 'Nước → Hơi Nước',
    subtitle: 'Sự chuyển thể của nước',
    icon: '💧',
    difficulty: 'basic',
    difficultyLabel: 'Cơ bản',
    ingredientName: 'Nước (H₂O)',
    ingredientColor: 0x4488ff,
    ingredientType: 'sphere',
    resultName: 'Hơi Nước',
    resultIcon: '☁️',
    resultColor: 0xddeeff,
    maxTemp: 150,
    nodalPoint: 100,
    degree: [0, 99],
    philosophy: {
      luong: 'Nhiệt độ tăng dần từ 0°C đến 100°C — đây là sự thay đổi về LƯỢNG.',
      do: 'Từ 0°C đến 99°C, nước vẫn giữ nguyên thể lỏng. Khoảng này gọi là "ĐỘ" — giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi về chất.',
      diemNut: '100°C là "ĐIỂM NÚT" — mốc mà tại đó sự tích lũy về lượng đã đạt đến giới hạn, chuẩn bị cho sự thay đổi về chất.',
      buocNhay: 'Tại 100°C, nước chuyển từ thể LỎNG sang thể KHÍ — đây là "BƯỚC NHẢY", sự chuyển hóa về chất diễn ra nhanh chóng và rõ rệt.',
      chatMoi: 'Hơi nước có CHẤT hoàn toàn khác nước lỏng: không có hình dạng cố định, khuếch tán mạnh, năng lượng cao hơn, có thể sinh công.',
      yNghia: 'Bài học: Mọi sự biến đổi về chất đều bắt nguồn từ sự tích lũy dần dần về lượng. Không có phép màu — chỉ có sự kiên nhẫn tích lũy cho đến khi đạt ngưỡng.'
    }
  },
  {
    id: 'carbon_diamond',
    name: 'Than → Kim Cương',
    subtitle: 'Phép màu của áp suất và nhiệt',
    icon: '💎',
    difficulty: 'medium',
    difficultyLabel: 'Trung bình',
    ingredientName: 'Than đá (Carbon)',
    ingredientColor: 0x1a1a1a,
    ingredientType: 'rock',
    resultName: 'Kim Cương',
    resultIcon: '💎',
    resultColor: 0x88ffff,
    maxTemp: 2000,
    nodalPoint: 1500,
    degree: [0, 1499],
    philosophy: {
      luong: 'Nhiệt độ tăng từ 0°C → 1500°C, kèm áp suất cực cao ~50.000 atm. Cả hai đều là sự thay đổi về LƯỢNG.',
      do: 'Từ 0°C đến 1499°C, carbon vẫn là than đen — "ĐỘ" kéo dài rất lâu, khiến ta tưởng như không có gì thay đổi.',
      diemNut: '1500°C + 50.000 atm — "ĐIỂM NÚT" đòi hỏi sự kết hợp của NHIỀU yếu tố lượng cùng lúc mới tạo nên bước nhảy.',
      buocNhay: 'Các nguyên tử carbon tái sắp xếp từ cấu trúc lớp (graphite) sang cấu trúc tứ diện (diamond) — "BƯỚC NHẢY" ngoạn mục!',
      chatMoi: 'Kim cương — vật liệu cứng nhất tự nhiên, trong suốt, khúc xạ ánh sáng tuyệt đẹp — CHẤT hoàn toàn mới từ cùng nguyên tố Carbon.',
      yNghia: 'Bài học: Đôi khi bước nhảy đòi hỏi nhiều yếu tố lượng kết hợp. Giống như thành công — cần cả nỗ lực, thời gian, và đúng cơ hội.'
    }
  },
  {
    id: 'sand_glass',
    name: 'Cát → Thủy Tinh',
    subtitle: 'Từ hạt cát đến sự trong suốt',
    icon: '🔮',
    difficulty: 'medium',
    difficultyLabel: 'Trung bình',
    ingredientName: 'Cát (SiO₂)',
    ingredientColor: 0xcdb87d,
    ingredientType: 'particles',
    resultName: 'Thủy Tinh',
    resultIcon: '🔮',
    resultColor: 0xaaddff,
    maxTemp: 2200,
    nodalPoint: 1700,
    degree: [0, 1699],
    philosophy: {
      luong: 'Nhiệt độ tăng dần từ 0°C đến 1700°C — sự thay đổi về LƯỢNG diễn ra từ từ, liên tục.',
      do: 'Từ 0°C đến 1699°C, cát nóng dần lên nhưng vẫn là những hạt rời rạc — "ĐỘ" rất rộng.',
      diemNut: '1700°C — "ĐIỂM NÚT", cát bắt đầu nóng chảy, các hạt rời rạc hợp nhất.',
      buocNhay: 'Hàng triệu hạt cát rời rạc → một khối thủy tinh trong suốt — "BƯỚC NHẢY" từ rời rạc sang liên tục.',
      chatMoi: 'Thủy tinh trong suốt, cứng, cho ánh sáng xuyên qua — CHẤT hoàn toàn khác biệt với cát vàng mờ đục.',
      yNghia: 'Bài học: Từ muôn vàn cá thể nhỏ bé (lượng), khi đủ điều kiện, chúng hợp nhất tạo nên tổng thể hoàn toàn mới (chất). Tri thức cũng vậy — tích lũy đủ sẽ tạo nên sự thấu hiểu sâu sắc.'
    }
  },
  {
    id: 'ore_steel',
    name: 'Quặng Sắt → Thép',
    subtitle: 'Rèn sắt thành thép',
    icon: '⚔️',
    difficulty: 'advanced',
    difficultyLabel: 'Nâng cao',
    ingredientName: 'Quặng Sắt (Fe₂O₃)',
    ingredientColor: 0x884422,
    ingredientType: 'rock',
    resultName: 'Thép',
    resultIcon: '⚔️',
    resultColor: 0xbbbbcc,
    maxTemp: 2000,
    nodalPoint: 1538,
    degree: [0, 1537],
    philosophy: {
      luong: 'Nhiệt độ tăng đến 1538°C, kết hợp với lượng carbon chính xác — nhiều yếu tố LƯỢNG cùng tác động.',
      do: 'Dưới 1538°C, quặng sắt vẫn là khối đá chứa oxit sắt — "ĐỘ" chưa bị phá vỡ.',
      diemNut: '1538°C — "ĐIỂM NÚT", sắt nóng chảy, carbon hòa tan vào cấu trúc kim loại.',
      buocNhay: 'Quặng sắt giòn, dễ vỡ → Thép cứng cáp, dẻo dai — "BƯỚC NHẢY" triệt để về tính chất vật lý.',
      chatMoi: 'Thép có tính đàn hồi, chịu lực, có thể uốn mà không gãy — CHẤT hoàn toàn mới, ưu việt hơn.',
      yNghia: 'Bài học: "Thép đã tôi thế đấy!" — Con người qua thử thách và rèn luyện (tích lũy về lượng), trở nên mạnh mẽ, bản lĩnh hơn (chất mới). Khó khăn chính là nhiệt độ tôi luyện.'
    }
  },
  {
    id: 'clay_ceramic',
    name: 'Đất Sét → Gốm Sứ',
    subtitle: 'Nghệ thuật từ lửa — không thể đảo ngược',
    icon: '🏺',
    difficulty: 'advanced',
    difficultyLabel: 'Nâng cao',
    ingredientName: 'Đất Sét',
    ingredientColor: 0x8B6914,
    ingredientType: 'blob',
    resultName: 'Gốm Sứ',
    resultIcon: '🏺',
    resultColor: 0xffeedd,
    maxTemp: 1500,
    nodalPoint: 1000,
    degree: [0, 999],
    philosophy: {
      luong: 'Nhiệt độ tăng từ 0°C đến 1000°C, duy trì trong thời gian dài — LƯỢNG bao gồm cả nhiệt độ và thời gian.',
      do: 'Dưới 1000°C, đất sét vẫn mềm, vẫn có thể nhào nặn lại — "ĐỘ" cho phép quay lại trạng thái cũ.',
      diemNut: '1000°C — "ĐIỂM NÚT" nơi phản ứng hóa học xảy ra không thể đảo ngược (sintering).',
      buocNhay: 'Đất sét mềm → Gốm sứ cứng — "BƯỚC NHẢY" đặc biệt vì KHÔNG THỂ ĐẢO NGƯỢC! Gốm không bao giờ trở lại thành đất sét.',
      chatMoi: 'Gốm sứ cứng, chịu nước, bền vững với thời gian — CHẤT mới bền vững, không thể quay về chất cũ.',
      yNghia: 'Bài học sâu sắc: Một số bước nhảy là KHÔNG THỂ ĐẢO NGƯỢC. Giống như sự trưởng thành — khi nhận thức đã thay đổi, ta không thể quay về cách nghĩ cũ. Hãy cẩn trọng với mỗi bước nhảy trong cuộc đời.'
    }
  }
];

// =============================================
// GLOBAL STATE
// =============================================
let scene, camera, renderer, controls;
let currentState = 'INTRO';
let currentExperiment = null;
let currentExperimentIndex = 0;
let currentTemp = 0;
let transformed = false;
let clock;

// 3D Objects
let furnaceGroup, ingredientMesh, resultMesh;
let fireParticles, transformBurstParticles;
let furnaceInnerLight;
let floorMesh;

// Fire particle data
let firePositions, fireVelocities, fireSizes, fireColors, fireLifetimes;
const FIRE_COUNT = 300;

// Burst particle data
let burstPositions, burstVelocities, burstColors, burstLifetimes;
const BURST_COUNT = 500;
let burstActive = false;
let burstTime = 0;

// Environment
let envParticles;

// Audio
const audio = new AudioEngine();
let lastTempTick = 0;
let nodalReachedPlayed = false;

// Quiz State
let quizCurrentLevel = 0;
let quizCurrentQuestion = 0;
let quizScore = 0;
let quizAnswered = false;
let quizAnswers = []; // track user answers

// Background Music (external file)
let bgmElement = null;

// =============================================
// SCENE INITIALIZATION
// =============================================
function initScene() {
  clock = new THREE.Clock();

  // Scene
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x08080e);
  scene.fog = new THREE.FogExp2(0x08080e, 0.04);

  // Camera
  camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 3, 6);
  camera.lookAt(0, 1.2, 0);

  // Renderer
  const canvas = document.getElementById('game-canvas');
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  // Controls
  controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.maxPolarAngle = Math.PI * 0.55;
  controls.minPolarAngle = Math.PI * 0.15;
  controls.maxDistance = 10;
  controls.minDistance = 3;
  controls.target.set(0, 1.2, 0);
  controls.enablePan = false;

  // Lights
  createLights();

  // Environment
  createEnvironment();

  // Furnace
  createFurnace();

  // Fire particles
  createFireParticles();

  // Burst particles
  createBurstParticles();

  // Floating environment particles
  createEnvParticles();

  // Handle resize
  window.addEventListener('resize', onResize);

  // Start render loop
  animate();
}

function createLights() {
  // Ambient light - very dim
  const ambient = new THREE.AmbientLight(0x111122, 0.4);
  scene.add(ambient);

  // Main key light from above
  const keyLight = new THREE.DirectionalLight(0x8888aa, 0.3);
  keyLight.position.set(3, 8, 4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 0.5;
  keyLight.shadow.camera.far = 20;
  keyLight.shadow.camera.left = -5;
  keyLight.shadow.camera.right = 5;
  keyLight.shadow.camera.top = 5;
  keyLight.shadow.camera.bottom = -5;
  scene.add(keyLight);

  // Furnace inner glow
  furnaceInnerLight = new THREE.PointLight(0xff4400, 0, 8, 2);
  furnaceInnerLight.position.set(0, 1.5, 0);
  furnaceInnerLight.castShadow = true;
  scene.add(furnaceInnerLight);

  // Rim lights for atmosphere
  const rimLeft = new THREE.PointLight(0x2244aa, 0.25, 15);
  rimLeft.position.set(-6, 3, -4);
  scene.add(rimLeft);

  const rimRight = new THREE.PointLight(0xaa2244, 0.15, 15);
  rimRight.position.set(6, 3, -4);
  scene.add(rimRight);
}

function createEnvironment() {
  // Floor
  const floorGeo = new THREE.PlaneGeometry(30, 30);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x1a1a22,
    roughness: 0.95,
    metalness: 0.05
  });
  floorMesh = new THREE.Mesh(floorGeo, floorMat);
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  // Stone slabs pattern on floor
  for (let x = -4; x <= 4; x += 2) {
    for (let z = -3; z <= 5; z += 2) {
      const slab = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.08, 1.8),
        new THREE.MeshStandardMaterial({
          color: new THREE.Color().setHSL(0, 0, 0.08 + Math.random() * 0.04),
          roughness: 0.9
        })
      );
      slab.position.set(x + (Math.random() - 0.5) * 0.1, 0.04, z + (Math.random() - 0.5) * 0.1);
      slab.receiveShadow = true;
      scene.add(slab);
    }
  }

  // Back wall
  const wallGeo = new THREE.PlaneGeometry(20, 10);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x111118, roughness: 0.95 });
  const wall = new THREE.Mesh(wallGeo, wallMat);
  wall.position.set(0, 5, -5);
  scene.add(wall);

  // Side columns
  [-4, 4].forEach(x => {
    const col = new THREE.Mesh(
      new THREE.BoxGeometry(0.6, 6, 0.6),
      new THREE.MeshStandardMaterial({ color: 0x222230, roughness: 0.85 })
    );
    col.position.set(x, 3, -4.5);
    col.castShadow = true;
    scene.add(col);
  });

  // Shelf on right side
  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(2.5, 0.1, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.8 })
  );
  shelf.position.set(4, 2, -2);
  shelf.castShadow = true;
  scene.add(shelf);

  // Some decorative pots on shelf
  [3.3, 4, 4.7].forEach((px, i) => {
    const potGeo = new THREE.CylinderGeometry(0.1, 0.15, 0.3, 8);
    const potMat = new THREE.MeshStandardMaterial({
      color: [0x884422, 0x668844, 0x445588][i],
      roughness: 0.7
    });
    const pot = new THREE.Mesh(potGeo, potMat);
    pot.position.set(px, 2.2, -2);
    pot.castShadow = true;
    scene.add(pot);
  });

  // Anvil on left
  const anvilBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.6, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x333340, roughness: 0.6, metalness: 0.3 })
  );
  anvilBase.position.set(-3, 0.3, 1);
  anvilBase.castShadow = true;
  scene.add(anvilBase);

  const anvilTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.0, 0.15, 0.6),
    new THREE.MeshStandardMaterial({ color: 0x444455, roughness: 0.4, metalness: 0.5 })
  );
  anvilTop.position.set(-3, 0.67, 1);
  anvilTop.castShadow = true;
  scene.add(anvilTop);
}

// =============================================
// FURNACE (Lò nung)
// =============================================
function createFurnace() {
  furnaceGroup = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({
    color: 0x3a3a42,
    roughness: 0.88,
    metalness: 0.05
  });

  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x222228,
    roughness: 0.92,
    metalness: 0.02
  });

  // Main body - base
  const base = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.5, 2), stoneMat);
  base.position.y = 0.25;
  base.castShadow = true;
  base.receiveShadow = true;
  furnaceGroup.add(base);

  // Main body - middle
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.2, 2, 8),
    stoneMat
  );
  body.position.y = 1.5;
  body.castShadow = true;
  furnaceGroup.add(body);

  // Top dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2),
    stoneMat
  );
  dome.position.y = 2.5;
  dome.castShadow = true;
  furnaceGroup.add(dome);

  // Opening (front face) - dark recess
  const openingGeo = new THREE.CircleGeometry(0.6, 16);
  const openingMat = new THREE.MeshStandardMaterial({
    color: 0x080808,
    emissive: 0x110800,
    emissiveIntensity: 0.3,
    roughness: 1.0
  });
  const opening = new THREE.Mesh(openingGeo, openingMat);
  opening.position.set(0, 1.3, 1.12);
  furnaceGroup.add(opening);
  furnaceGroup.userData.opening = opening;

  // Brick rim around opening
  const brickMat = new THREE.MeshStandardMaterial({
    color: 0x6b3322,
    roughness: 0.85
  });
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(0.65, 0.1, 8, 16),
    brickMat
  );
  rim.position.set(0, 1.3, 1.1);
  furnaceGroup.add(rim);

  // Chimney
  const chimney = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.35, 1.5, 6),
    darkStoneMat
  );
  chimney.position.set(0.3, 3.5, -0.2);
  chimney.castShadow = true;
  furnaceGroup.add(chimney);

  // Chimney top
  const chimneyTop = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.25, 0.2, 6),
    darkStoneMat
  );
  chimneyTop.position.set(0.3, 4.3, -0.2);
  furnaceGroup.add(chimneyTop);

  // Decorative bricks on body
  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const brick = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.15, 0.08),
      brickMat
    );
    brick.position.set(
      Math.sin(angle) * 1.15,
      1.8 + Math.sin(i * 1.5) * 0.2,
      Math.cos(angle) * 1.15
    );
    brick.lookAt(0, brick.position.y, 0);
    furnaceGroup.add(brick);
  }

  // Bellows (ống thổi lửa) on the side
  const bellowsBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.3, 0.6, 8),
    new THREE.MeshStandardMaterial({ color: 0x5a3a1a, roughness: 0.7 })
  );
  bellowsBody.rotation.z = Math.PI / 4;
  bellowsBody.position.set(1.5, 0.8, 0.5);
  furnaceGroup.add(bellowsBody);

  // Bellows handle
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.8, 6),
    new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.6 })
  );
  handle.rotation.z = Math.PI / 4;
  handle.position.set(2.0, 0.45, 0.5);
  furnaceGroup.add(handle);

  furnaceGroup.position.set(0, 0, 0);
  scene.add(furnaceGroup);
}

// =============================================
// INGREDIENTS (Nguyên liệu)
// =============================================
function createIngredient(experiment) {
  if (ingredientMesh) {
    scene.remove(ingredientMesh);
    ingredientMesh.geometry.dispose();
    ingredientMesh.material.dispose();
  }

  let geo;
  const type = experiment.ingredientType;

  switch (type) {
    case 'sphere':
      geo = new THREE.SphereGeometry(0.35, 32, 32);
      break;
    case 'rock':
      geo = new THREE.DodecahedronGeometry(0.35, 1);
      // Randomize vertices for rocky look
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const offset = 0.9 + Math.random() * 0.2;
        pos.setXYZ(i, pos.getX(i) * offset, pos.getY(i) * offset, pos.getZ(i) * offset);
      }
      geo.computeVertexNormals();
      break;
    case 'particles':
      // Cluster of small spheres to look like sand
      geo = new THREE.IcosahedronGeometry(0.35, 2);
      break;
    case 'blob':
      geo = new THREE.SphereGeometry(0.35, 12, 8);
      // Distort for blobby look
      const posB = geo.attributes.position;
      for (let i = 0; i < posB.count; i++) {
        const factor = 0.85 + Math.random() * 0.3;
        posB.setXYZ(i, posB.getX(i) * factor, posB.getY(i) * (0.7 + Math.random() * 0.4), posB.getZ(i) * factor);
      }
      geo.computeVertexNormals();
      break;
    default:
      geo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
  }

  const mat = new THREE.MeshStandardMaterial({
    color: experiment.ingredientColor,
    roughness: type === 'sphere' ? 0.2 : 0.75,
    metalness: type === 'sphere' ? 0.0 : 0.1,
    transparent: type === 'sphere',
    opacity: type === 'sphere' ? 0.75 : 1.0,
  });

  ingredientMesh = new THREE.Mesh(geo, mat);
  ingredientMesh.position.set(0, 1.3, 2.2);
  ingredientMesh.castShadow = true;
  scene.add(ingredientMesh);
}

function createResult(experiment) {
  if (resultMesh) {
    scene.remove(resultMesh);
    resultMesh.geometry.dispose();
    resultMesh.material.dispose();
  }

  let geo;
  let mat;
  const id = experiment.id;

  switch (id) {
    case 'water_steam':
      // Cloud-like particles cluster
      geo = new THREE.IcosahedronGeometry(0.4, 2);
      const posS = geo.attributes.position;
      for (let i = 0; i < posS.count; i++) {
        posS.setXYZ(i, posS.getX(i) * (0.8 + Math.random() * 0.4), posS.getY(i) * (0.6 + Math.random() * 0.5), posS.getZ(i) * (0.8 + Math.random() * 0.4));
      }
      geo.computeVertexNormals();
      mat = new THREE.MeshPhysicalMaterial({
        color: 0xddeeff,
        transparent: true,
        opacity: 0.5,
        roughness: 1.0,
        metalness: 0,
      });
      break;
    case 'carbon_diamond':
      geo = new THREE.OctahedronGeometry(0.35, 0);
      mat = new THREE.MeshPhysicalMaterial({
        color: 0x88eeff,
        transparent: true,
        opacity: 0.85,
        roughness: 0.0,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.0,
        ior: 2.42,
        reflectivity: 1.0,
      });
      break;
    case 'sand_glass':
      geo = new THREE.BoxGeometry(0.5, 0.6, 0.08);
      mat = new THREE.MeshPhysicalMaterial({
        color: 0xccddff,
        transparent: true,
        opacity: 0.4,
        roughness: 0.0,
        metalness: 0.0,
        clearcoat: 1.0,
        transmission: 0.8,
      });
      break;
    case 'ore_steel':
      geo = new THREE.BoxGeometry(0.45, 0.45, 0.45);
      mat = new THREE.MeshStandardMaterial({
        color: 0xbbbbcc,
        roughness: 0.2,
        metalness: 0.85,
      });
      break;
    case 'clay_ceramic':
      // Simple vase/pot shape
      const points = [];
      for (let i = 0; i < 12; i++) {
        const t = i / 11;
        const r = 0.15 + Math.sin(t * Math.PI) * 0.15 + (t > 0.7 ? (t - 0.7) * 0.3 : 0);
        points.push(new THREE.Vector2(r, t * 0.7));
      }
      geo = new THREE.LatheGeometry(points, 16);
      mat = new THREE.MeshStandardMaterial({
        color: 0xffeedd,
        roughness: 0.45,
        metalness: 0.0,
      });
      break;
    default:
      geo = new THREE.SphereGeometry(0.35, 16, 16);
      mat = new THREE.MeshStandardMaterial({ color: experiment.resultColor });
  }

  resultMesh = new THREE.Mesh(geo, mat);
  resultMesh.position.set(0, 1.3, 2.2);
  resultMesh.castShadow = true;
  resultMesh.visible = false;
  resultMesh.scale.set(0, 0, 0);
  scene.add(resultMesh);
}

// =============================================
// FIRE PARTICLE SYSTEM
// =============================================
function createFireParticles() {
  const geo = new THREE.BufferGeometry();
  firePositions = new Float32Array(FIRE_COUNT * 3);
  fireColors = new Float32Array(FIRE_COUNT * 3);
  fireSizes = new Float32Array(FIRE_COUNT);
  fireVelocities = new Float32Array(FIRE_COUNT * 3);
  fireLifetimes = new Float32Array(FIRE_COUNT);

  for (let i = 0; i < FIRE_COUNT; i++) {
    resetFireParticle(i);
  }

  geo.setAttribute('position', new THREE.BufferAttribute(firePositions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(fireColors, 3));
  geo.setAttribute('size', new THREE.BufferAttribute(fireSizes, 1));

  const mat = new THREE.PointsMaterial({
    size: 0.12,
    vertexColors: true,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  });

  fireParticles = new THREE.Points(geo, mat);
  fireParticles.position.set(0, 0.8, 0.5);
  scene.add(fireParticles);
}

function resetFireParticle(i) {
  const i3 = i * 3;
  firePositions[i3] = (Math.random() - 0.5) * 0.8;
  firePositions[i3 + 1] = Math.random() * 0.3;
  firePositions[i3 + 2] = (Math.random() - 0.5) * 0.8;

  fireVelocities[i3] = (Math.random() - 0.5) * 0.3;
  fireVelocities[i3 + 1] = 0.5 + Math.random() * 1.5;
  fireVelocities[i3 + 2] = (Math.random() - 0.5) * 0.3;

  fireLifetimes[i] = Math.random();

  // Fire color: yellow core → orange → red tips
  const t = Math.random();
  fireColors[i3] = 1;
  fireColors[i3 + 1] = 0.3 + t * 0.5;
  fireColors[i3 + 2] = t * 0.1;

  fireSizes[i] = 0.05 + Math.random() * 0.1;
}

function updateFireParticles(delta, intensity) {
  const positions = fireParticles.geometry.attributes.position.array;
  const colors = fireParticles.geometry.attributes.color.array;
  const sizes = fireParticles.geometry.attributes.size.array;

  for (let i = 0; i < FIRE_COUNT; i++) {
    const i3 = i * 3;
    fireLifetimes[i] += delta * (1 + intensity * 2);

    if (fireLifetimes[i] > 1) {
      resetFireParticle(i);
      positions[i3] = firePositions[i3];
      positions[i3 + 1] = firePositions[i3 + 1];
      positions[i3 + 2] = firePositions[i3 + 2];
    } else {
      const t = fireLifetimes[i];
      positions[i3] += fireVelocities[i3] * delta * 0.5;
      positions[i3 + 1] += fireVelocities[i3 + 1] * delta * intensity;
      positions[i3 + 2] += fireVelocities[i3 + 2] * delta * 0.5;

      // Fade color from yellow to dark red
      colors[i3] = Math.max(0, 1 - t * 0.5);
      colors[i3 + 1] = Math.max(0, 0.5 * (1 - t));
      colors[i3 + 2] = 0;

      // Shrink with age
      sizes[i] = fireSizes[i] * (1 - t) * intensity;
    }
  }

  fireParticles.geometry.attributes.position.needsUpdate = true;
  fireParticles.geometry.attributes.color.needsUpdate = true;
  fireParticles.geometry.attributes.size.needsUpdate = true;
}

// =============================================
// BURST PARTICLE SYSTEM (for transformation)
// =============================================
function createBurstParticles() {
  const geo = new THREE.BufferGeometry();
  burstPositions = new Float32Array(BURST_COUNT * 3);
  burstColors = new Float32Array(BURST_COUNT * 3);
  burstVelocities = new Float32Array(BURST_COUNT * 3);
  burstLifetimes = new Float32Array(BURST_COUNT);

  for (let i = 0; i < BURST_COUNT; i++) {
    burstPositions[i * 3] = 0;
    burstPositions[i * 3 + 1] = 1.3;
    burstPositions[i * 3 + 2] = 2.2;
    burstLifetimes[i] = 2; // Start dead
  }

  geo.setAttribute('position', new THREE.BufferAttribute(burstPositions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(burstColors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.08,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  });

  transformBurstParticles = new THREE.Points(geo, mat);
  transformBurstParticles.visible = false;
  scene.add(transformBurstParticles);
}

function triggerBurst(color) {
  burstActive = true;
  burstTime = 0;
  transformBurstParticles.visible = true;

  const r = ((color >> 16) & 0xff) / 255;
  const g = ((color >> 8) & 0xff) / 255;
  const b = (color & 0xff) / 255;

  for (let i = 0; i < BURST_COUNT; i++) {
    const i3 = i * 3;
    burstPositions[i3] = 0;
    burstPositions[i3 + 1] = 1.3;
    burstPositions[i3 + 2] = 2.2;

    const theta = Math.random() * Math.PI * 2;
    const phi = Math.random() * Math.PI;
    const speed = 2 + Math.random() * 5;
    burstVelocities[i3] = Math.sin(phi) * Math.cos(theta) * speed;
    burstVelocities[i3 + 1] = Math.sin(phi) * Math.sin(theta) * speed * 0.8 + 1;
    burstVelocities[i3 + 2] = Math.cos(phi) * speed;

    burstColors[i3] = r + Math.random() * 0.3;
    burstColors[i3 + 1] = g + Math.random() * 0.3;
    burstColors[i3 + 2] = b + Math.random() * 0.3;

    burstLifetimes[i] = 0;
  }
}

function updateBurstParticles(delta) {
  if (!burstActive) return;

  burstTime += delta;
  if (burstTime > 3) {
    burstActive = false;
    transformBurstParticles.visible = false;
    return;
  }

  const positions = transformBurstParticles.geometry.attributes.position.array;
  const colors = transformBurstParticles.geometry.attributes.color.array;

  for (let i = 0; i < BURST_COUNT; i++) {
    const i3 = i * 3;
    burstLifetimes[i] += delta;
    const t = burstLifetimes[i];

    positions[i3] += burstVelocities[i3] * delta;
    positions[i3 + 1] += burstVelocities[i3 + 1] * delta - 2 * delta * t; // Gravity
    positions[i3 + 2] += burstVelocities[i3 + 2] * delta;

    // Slow down
    burstVelocities[i3] *= 0.98;
    burstVelocities[i3 + 1] *= 0.98;
    burstVelocities[i3 + 2] *= 0.98;

    // Fade
    const fade = Math.max(0, 1 - t * 0.5);
    colors[i3] *= (0.99);
    colors[i3 + 1] *= (0.99);
    colors[i3 + 2] *= (0.99);
  }

  transformBurstParticles.geometry.attributes.position.needsUpdate = true;
  transformBurstParticles.geometry.attributes.color.needsUpdate = true;
}

// =============================================
// ENVIRONMENT PARTICLES (floating dust/embers)
// =============================================
function createEnvParticles() {
  const count = 100;
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 15;
    positions[i3 + 1] = Math.random() * 6;
    positions[i3 + 2] = (Math.random() - 0.5) * 12;

    const brightness = 0.3 + Math.random() * 0.2;
    colors[i3] = brightness + 0.1;
    colors[i3 + 1] = brightness * 0.7;
    colors[i3 + 2] = brightness * 0.3;
  }

  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.04,
    vertexColors: true,
    transparent: true,
    opacity: 0.4,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true
  });

  envParticles = new THREE.Points(geo, mat);
  scene.add(envParticles);
}

function updateEnvParticles(time) {
  if (!envParticles) return;
  const positions = envParticles.geometry.attributes.position.array;
  for (let i = 0; i < positions.length / 3; i++) {
    const i3 = i * 3;
    positions[i3 + 1] += Math.sin(time + i) * 0.001;
    positions[i3] += Math.cos(time * 0.5 + i) * 0.0005;
  }
  envParticles.geometry.attributes.position.needsUpdate = true;
}

// =============================================
// ANIMATION LOOP
// =============================================
function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);
  const time = clock.getElapsedTime();

  // Update controls
  controls.update();

  // Fire intensity based on temperature
  const intensity = currentExperiment
    ? Math.max(0.05, currentTemp / currentExperiment.maxTemp)
    : 0.15;

  // Update furnace glow
  furnaceInnerLight.intensity = intensity * 3;
  furnaceInnerLight.color.setHSL(
    0.05 + (1 - intensity) * 0.05,
    1,
    0.4 + intensity * 0.2
  );

  // Update furnace opening emissive
  if (furnaceGroup.userData.opening) {
    furnaceGroup.userData.opening.material.emissiveIntensity = intensity * 2;
    furnaceGroup.userData.opening.material.emissive.setHSL(
      0.05,
      1,
      intensity * 0.4
    );
  }

  // Fire particles
  updateFireParticles(delta, intensity);

  // Burst particles
  updateBurstParticles(delta);

  // Env particles
  updateEnvParticles(time);

  // Animate ingredient (floating bob)
  if (ingredientMesh && ingredientMesh.visible) {
    ingredientMesh.position.y = 1.3 + Math.sin(time * 2) * 0.08;
    ingredientMesh.rotation.y += delta * 0.5;

    // Heat effect: change color when getting hot
    if (currentExperiment && currentTemp > 0) {
      const heatRatio = currentTemp / currentExperiment.nodalPoint;
      if (heatRatio > 0.5) {
        ingredientMesh.material.emissive = new THREE.Color(0xff4400);
        ingredientMesh.material.emissiveIntensity = (heatRatio - 0.5) * 0.8;
      } else {
        ingredientMesh.material.emissiveIntensity = 0;
      }
    }
  }

  // Animate result (spinning + glowing)
  if (resultMesh && resultMesh.visible) {
    resultMesh.position.y = 1.3 + Math.sin(time * 1.5) * 0.08;
    resultMesh.rotation.y += delta * 0.8;

    if (resultMesh.material.emissive) {
      resultMesh.material.emissiveIntensity = 0.2 + Math.sin(time * 3) * 0.1;
    }
  }

  // Render
  renderer.render(scene, camera);
}

// =============================================
// UI MANAGEMENT
// =============================================
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const screen = document.getElementById(screenId);
  if (screen) screen.classList.add('active');
  currentState = screenId;

  // --- Audio: SFX only (BGM from external file) ---
  audio.playWhoosh();
  if (screenId === 'result-screen' || screenId === 'quiz-result-screen') {
    audio.playSuccess();
  }
}

function setupUI() {
  // Start button
  document.getElementById('btn-start').addEventListener('click', () => {
    // Initialize audio on first user gesture
    audio.init();
    audio.playClick();
    playBGM(); // Start background music if available
    showScreen('select-screen');
    generateExperimentCards();
  });

  // Sound toggle button
  const muteBtn = document.getElementById('btn-mute');
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      const muted = audio.toggleMute();
      muteBtn.textContent = muted ? '🔇' : '🔊';
      muteBtn.title = muted ? 'Bật âm thanh' : 'Tắt âm thanh';
      // Also mute/unmute BGM
      if (bgmElement) bgmElement.volume = muted ? 0 : 0.35;
    });
  }

  // Back to menu
  document.getElementById('btn-back-menu').addEventListener('click', () => {
    audio.playClick();
    showScreen('intro-screen');
  });

  // Back to select
  document.getElementById('btn-back-select').addEventListener('click', () => {
    audio.playClick();
    showScreen('select-screen');
    resetExperiment();
  });

  // Temperature slider
  const slider = document.getElementById('temp-slider');
  slider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value);
    setTemperature(val);
  });

  // Transform button
  document.getElementById('btn-transform').addEventListener('click', () => {
    if (currentExperiment && currentTemp >= currentExperiment.nodalPoint && !transformed) {
      audio.playClick();
      triggerTransformation();
    }
  });

  // Retry
  document.getElementById('btn-retry').addEventListener('click', () => {
    audio.playClick();
    showScreen('game-ui');
    startExperiment(currentExperimentIndex);
  });

  // Next experiment
  document.getElementById('btn-next').addEventListener('click', () => {
    audio.playClick();
    const nextIndex = (currentExperimentIndex + 1) % EXPERIMENTS.length;
    showScreen('game-ui');
    startExperiment(nextIndex);
  });

  // === QUIZ UI SETUP ===

  // Quiz mode button
  document.getElementById('btn-quiz-mode').addEventListener('click', () => {
    audio.init();
    audio.playClick();
    playBGM(); // Start background music if available
    showScreen('quiz-select-screen');
    generateQuizLevelCards();
  });

  // Quiz back button
  document.getElementById('btn-quiz-back').addEventListener('click', () => {
    audio.playClick();
    showScreen('intro-screen');
  });

  // Quiz exit
  document.getElementById('btn-quiz-exit').addEventListener('click', () => {
    audio.playClick();
    showScreen('quiz-select-screen');
  });

  // Quiz next question
  document.getElementById('btn-quiz-next').addEventListener('click', () => {
    audio.playClick();
    quizNextQuestion();
  });

  // Quiz result buttons
  document.getElementById('btn-quiz-retry').addEventListener('click', () => {
    audio.playClick();
    startQuizLevel(quizCurrentLevel);
  });

  document.getElementById('btn-quiz-next-level').addEventListener('click', () => {
    audio.playClick();
    const nextLevel = (quizCurrentLevel + 1) % QUIZ_LEVELS.length;
    startQuizLevel(nextLevel);
  });

  document.getElementById('btn-quiz-home').addEventListener('click', () => {
    audio.playClick();
    showScreen('intro-screen');
  });
}

function generateExperimentCards() {
  const grid = document.getElementById('experiment-grid');
  grid.innerHTML = '';

  EXPERIMENTS.forEach((exp, index) => {
    const card = document.createElement('div');
    card.className = 'experiment-card';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
      <span class="card-icon">${exp.icon}</span>
      <div class="card-title">${exp.name}</div>
      <div class="card-subtitle">${exp.subtitle}</div>
      <span class="card-difficulty ${exp.difficulty}">${exp.difficultyLabel}</span>
    `;
    card.addEventListener('click', () => {
      audio.playClick();
      showScreen('game-ui');
      startExperiment(index);
    });
    card.addEventListener('mouseenter', () => {
      audio.playHover();
    });
    grid.appendChild(card);
  });
}

// =============================================
// GAME LOGIC
// =============================================
function startExperiment(index) {
  currentExperimentIndex = index;
  currentExperiment = EXPERIMENTS[index];
  currentTemp = 0;
  transformed = false;
  nodalReachedPlayed = false;

  // Create 3D objects
  createIngredient(currentExperiment);
  createResult(currentExperiment);

  // Reset UI
  const slider = document.getElementById('temp-slider');
  slider.max = currentExperiment.maxTemp;
  slider.value = 0;

  document.getElementById('experiment-name').textContent =
    `${currentExperiment.icon} ${currentExperiment.name}`;

  document.getElementById('ingredient-icon').textContent = currentExperiment.icon;
  document.getElementById('ingredient-name').textContent = currentExperiment.ingredientName;

  document.getElementById('temp-max-label').textContent = `${currentExperiment.maxTemp}°C`;

  // Set nodal marker position
  const nodalPercent = (currentExperiment.nodalPoint / currentExperiment.maxTemp) * 100;
  document.getElementById('temp-nodal-marker').style.left = `${nodalPercent}%`;

  // Reset degree display
  const safePercent = (currentExperiment.degree[1] / currentExperiment.maxTemp) * 100;
  document.getElementById('degree-safe').style.flexGrow = safePercent / 25;
  document.getElementById('degree-nodal').style.flexGrow = (100 - safePercent) / 25;

  // Reset button
  const btn = document.getElementById('btn-transform');
  btn.classList.remove('ready');
  btn.disabled = true;
  btn.innerHTML = '<span class="btn-icon">⚡</span> CHƯA ĐẠT ĐIỂM NÚT';

  // Reset instruction
  document.getElementById('instruction-toast').textContent = 'Kéo thanh nhiệt độ để tăng lượng 🔥';

  setTemperature(0);

  // Reset 3D state
  if (ingredientMesh) {
    ingredientMesh.visible = true;
    ingredientMesh.scale.set(1, 1, 1);
    ingredientMesh.material.emissiveIntensity = 0;
  }
  if (resultMesh) {
    resultMesh.visible = false;
    resultMesh.scale.set(0, 0, 0);
  }

  // Camera animation
  animateCamera(new THREE.Vector3(0, 2.5, 5.5), new THREE.Vector3(0, 1.2, 0));
}

function resetExperiment() {
  currentExperiment = null;
  currentTemp = 0;
  transformed = false;

  if (ingredientMesh) {
    scene.remove(ingredientMesh);
    ingredientMesh.geometry.dispose();
    ingredientMesh.material.dispose();
    ingredientMesh = null;
  }
  if (resultMesh) {
    scene.remove(resultMesh);
    resultMesh.geometry.dispose();
    resultMesh.material.dispose();
    resultMesh = null;
  }
}

function setTemperature(temp) {
  currentTemp = temp;

  // --- Audio: temperature tick & fire intensity ---
  if (currentExperiment) {
    // Play tick sound every 5 degrees
    if (Math.abs(temp - lastTempTick) >= 5) {
      audio.playTempTick(temp, currentExperiment.maxTemp);
      lastTempTick = temp;
    }
    // Update fire ambience intensity
    audio.setFireIntensity(temp / currentExperiment.maxTemp);
  }

  // Update display
  document.getElementById('temp-value').textContent = temp;

  // Update bar fill
  if (currentExperiment) {
    const percent = (temp / currentExperiment.maxTemp) * 100;
    document.getElementById('temp-bar-fill').style.width = `${percent}%`;

    // Color the temp value
    const tempEl = document.getElementById('temp-value');
    if (temp >= currentExperiment.nodalPoint) {
      tempEl.style.background = 'linear-gradient(180deg, #fff, #ff4400)';
      tempEl.style.webkitBackgroundClip = 'text';
    } else {
      tempEl.style.background = `linear-gradient(180deg, var(--text-primary), var(--fire-orange))`;
      tempEl.style.webkitBackgroundClip = 'text';
    }

    // Update degree description
    const degreeDesc = document.getElementById('degree-description');
    if (temp === 0) {
      degreeDesc.textContent = 'Tăng nhiệt độ từ từ để quan sát sự biến đổi...';
    } else if (temp < currentExperiment.nodalPoint * 0.3) {
      degreeDesc.textContent = `🟢 Đang trong khoảng "Độ" — ${currentExperiment.ingredientName} chưa có biến đổi về chất`;
    } else if (temp < currentExperiment.nodalPoint * 0.7) {
      degreeDesc.textContent = `🟡 Lượng đang tích lũy — ${currentExperiment.ingredientName} nóng dần nhưng chất chưa thay đổi`;
    } else if (temp < currentExperiment.nodalPoint) {
      degreeDesc.textContent = `🟠 SẮP ĐẠT ĐIỂM NÚT! Lượng đang tiến đến giới hạn của Độ...`;
    } else {
      degreeDesc.textContent = `🔴 ĐÃ VƯỢT ĐIỂM NÚT! Sẵn sàng cho BƯỚC NHẢY — sự biến đổi về chất!`;
    }

    // Update transform button
    const btn = document.getElementById('btn-transform');
    if (temp >= currentExperiment.nodalPoint && !transformed) {
      btn.classList.add('ready');
      btn.disabled = false;
      btn.innerHTML = '<span class="btn-icon">⚡</span> KÍCH HOẠT BƯỚC NHẢY!';

      // Audio: nodal point reached
      if (!nodalReachedPlayed) {
        audio.playNodalReached();
        nodalReachedPlayed = true;
      }

      // Instruction
      document.getElementById('instruction-toast').textContent =
        '⚡ Đã đạt Điểm Nút! Nhấn nút để kích hoạt Bước Nhảy!';
    } else if (!transformed) {
      btn.classList.remove('ready');
      btn.disabled = true;
      btn.innerHTML = '<span class="btn-icon">⚡</span> CHƯA ĐẠT ĐIỂM NÚT';
    }
  }
}

// =============================================
// TRANSFORMATION SEQUENCE
// =============================================
function triggerTransformation() {
  if (transformed) return;
  transformed = true;

  const exp = currentExperiment;

  // Disable controls during transformation
  const btn = document.getElementById('btn-transform');
  btn.disabled = true;
  btn.innerHTML = '<span class="btn-icon">✨</span> ĐANG BIẾN ĐỔI...';
  btn.classList.remove('ready');

  // 1. Screen shake
  document.body.classList.add('shake');
  setTimeout(() => document.body.classList.remove('shake'), 600);

  // 2. Show transformation overlay
  const overlay = document.getElementById('transform-overlay');
  document.getElementById('transform-sub').textContent =
    `${exp.ingredientName} → ${exp.resultName}`;
  overlay.classList.add('active');

  // 3. Particle burst
  triggerBurst(exp.resultColor);

  // 4. Audio: transformation sequence
  audio.playTransformation();

  // 4. Camera zoom
  animateCamera(new THREE.Vector3(0, 2, 3.5), new THREE.Vector3(0, 1.3, 2));

  // 5. Animate ingredient disappear + result appear
  setTimeout(() => {
    // Shrink ingredient
    if (ingredientMesh) {
      animateScale(ingredientMesh, 0, 500, () => {
        ingredientMesh.visible = false;
      });
    }
  }, 400);

  setTimeout(() => {
    // Show result
    if (resultMesh) {
      resultMesh.visible = true;
      resultMesh.scale.set(0, 0, 0);
      animateScale(resultMesh, 1, 800);

      // Add glow
      if (resultMesh.material.emissive !== undefined) {
        resultMesh.material.emissive = new THREE.Color(exp.resultColor);
        resultMesh.material.emissiveIntensity = 0.5;
      }

      // Add result light
      const resultLight = new THREE.PointLight(exp.resultColor, 2, 5);
      resultLight.position.copy(resultMesh.position);
      scene.add(resultLight);

      // Fade result light
      setTimeout(() => {
        const fadeLight = () => {
          resultLight.intensity *= 0.95;
          if (resultLight.intensity > 0.01) requestAnimationFrame(fadeLight);
          else scene.remove(resultLight);
        };
        fadeLight();
      }, 1500);
    }
  }, 1000);

  // 6. Hide overlay and show results
  setTimeout(() => {
    overlay.classList.remove('active');
  }, 2500);

  setTimeout(() => {
    showResultScreen();
  }, 3000);
}

// =============================================
// RESULT / PHILOSOPHY SCREEN
// =============================================
function showResultScreen() {
  const exp = currentExperiment;
  showScreen('result-screen');

  document.getElementById('result-icon').textContent = exp.resultIcon;
  document.getElementById('result-title').textContent = exp.resultName;
  document.getElementById('result-transformation').innerHTML =
    `${exp.icon} ${exp.ingredientName} <strong>→</strong> ${exp.resultIcon} ${exp.resultName}`;

  // Generate philosophy cards
  const cardsContainer = document.getElementById('philosophy-cards');
  cardsContainer.innerHTML = '';

  const philosophyItems = [
    { key: 'luong', label: 'LƯỢNG', icon: '📊', class: 'card-luong' },
    { key: 'do', label: 'ĐỘ', icon: '📏', class: 'card-do' },
    { key: 'diemNut', label: 'ĐIỂM NÚT', icon: '⚡', class: 'card-diemnut' },
    { key: 'buocNhay', label: 'BƯỚC NHẢY', icon: '🚀', class: 'card-buocnhay' },
    { key: 'chatMoi', label: 'CHẤT MỚI', icon: '✨', class: 'card-chatmoi' },
    { key: 'yNghia', label: 'Ý NGHĨA', icon: '💡', class: 'card-ynghia' }
  ];

  philosophyItems.forEach((item, index) => {
    const card = document.createElement('div');
    card.className = `philosophy-card ${item.class}`;
    card.style.animationDelay = `${0.3 + index * 0.15}s`;
    card.innerHTML = `
      <div class="phil-card-header">
        <span class="phil-card-icon">${item.icon}</span>
        <span class="phil-card-label">${item.label}</span>
      </div>
      <div class="phil-card-text">${exp.philosophy[item.key]}</div>
    `;
    cardsContainer.appendChild(card);
  });

  // Update next button text
  const nextIndex = (currentExperimentIndex + 1) % EXPERIMENTS.length;
  document.getElementById('btn-next').textContent =
    `${EXPERIMENTS[nextIndex].icon} ${EXPERIMENTS[nextIndex].name} →`;
}

// =============================================
// ANIMATION HELPERS
// =============================================
function animateScale(obj, targetScale, duration, onComplete) {
  const start = { x: obj.scale.x, y: obj.scale.y, z: obj.scale.z };
  const target = { x: targetScale, y: targetScale, z: targetScale };
  const startTime = performance.now();

  function tick() {
    const elapsed = performance.now() - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = easeOutBack(t);

    obj.scale.set(
      start.x + (target.x - start.x) * eased,
      start.y + (target.y - start.y) * eased,
      start.z + (target.z - start.z) * eased
    );

    if (t < 1) {
      requestAnimationFrame(tick);
    } else if (onComplete) {
      onComplete();
    }
  }
  tick();
}

function animateCamera(targetPos, targetLookAt) {
  const startPos = camera.position.clone();
  const startTarget = controls.target.clone();
  const startTime = performance.now();
  const duration = 1200;

  function tick() {
    const elapsed = performance.now() - startTime;
    const t = Math.min(elapsed / duration, 1);
    const eased = easeInOutCubic(t);

    camera.position.lerpVectors(startPos, targetPos, eased);
    controls.target.lerpVectors(startTarget, targetLookAt, eased);

    if (t < 1) requestAnimationFrame(tick);
  }
  tick();
}

function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// =============================================
// RESIZE HANDLER
// =============================================
function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// =============================================
// QUIZ SYSTEM
// =============================================
function generateQuizLevelCards() {
  const grid = document.getElementById('quiz-level-grid');
  grid.innerHTML = '';

  QUIZ_LEVELS.forEach((level, index) => {
    const card = document.createElement('div');
    card.className = 'quiz-level-card';
    card.style.animationDelay = `${index * 0.15}s`;
    card.style.background = level.bgGradient;
    card.style.borderColor = level.borderColor;
    card.innerHTML = `
      <span class="level-icon">${level.icon}</span>
      <div class="level-name" style="color: ${level.color}">${level.name}</div>
      <div class="level-subtitle">${level.subtitle}</div>
      <span class="level-count" style="color: ${level.color}; border-color: ${level.borderColor}">${level.questions.length} câu hỏi</span>
    `;
    card.addEventListener('click', () => {
      audio.playClick();
      startQuizLevel(index);
    });
    card.addEventListener('mouseenter', () => {
      audio.playHover();
    });
    grid.appendChild(card);
  });
}

function startQuizLevel(levelIndex) {
  quizCurrentLevel = levelIndex;
  quizCurrentQuestion = 0;
  quizScore = 0;
  quizAnswered = false;
  quizAnswers = [];

  const level = QUIZ_LEVELS[levelIndex];

  showScreen('quiz-play-screen');

  document.getElementById('quiz-level-badge').textContent =
    `${level.icon} ${level.name}`;
  document.getElementById('quiz-level-badge').style.borderColor = level.borderColor;

  showQuizQuestion();
}

function showQuizQuestion() {
  const level = QUIZ_LEVELS[quizCurrentLevel];
  const questions = level.questions;
  const q = questions[quizCurrentQuestion];
  quizAnswered = false;

  // Progress
  const total = questions.length;
  const progress = ((quizCurrentQuestion) / total) * 100;
  document.getElementById('quiz-progress-fill').style.width = `${progress}%`;
  document.getElementById('quiz-progress-text').textContent =
    `${quizCurrentQuestion + 1}/${total}`;

  // Score
  document.getElementById('quiz-score').textContent =
    `⭐ ${quizScore}/${quizCurrentQuestion}`;

  // Question
  document.getElementById('quiz-question-number').textContent =
    `Câu ${q.id}`;
  document.getElementById('quiz-question-text').textContent = q.question;

  // Re-animate question card
  const card = document.getElementById('quiz-question-card');
  card.style.animation = 'none';
  card.offsetHeight; // trigger reflow
  card.style.animation = 'fadeInUp 0.4s ease-out';

  // Options
  const optionsContainer = document.getElementById('quiz-options');
  optionsContainer.innerHTML = '';

  ['A', 'B', 'C', 'D'].forEach((letter, i) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.style.animationDelay = `${i * 0.08}s`;
    btn.innerHTML = `
      <span class="option-letter">${letter}</span>
      <span class="option-text">${q.options[letter]}</span>
    `;
    btn.addEventListener('click', () => handleQuizAnswer(letter, btn));
    optionsContainer.appendChild(btn);
  });

  // Hide feedback
  document.getElementById('quiz-feedback').classList.remove('visible');
}

function handleQuizAnswer(selectedLetter, selectedBtn) {
  if (quizAnswered) return;
  quizAnswered = true;

  const level = QUIZ_LEVELS[quizCurrentLevel];
  const q = level.questions[quizCurrentQuestion];
  const isCorrect = selectedLetter === q.answer;

  quizAnswers.push({
    questionId: q.id,
    selected: selectedLetter,
    correct: q.answer,
    isCorrect
  });

  if (isCorrect) {
    quizScore++;
    selectedBtn.classList.add('correct');
    audio.playSuccess();
  } else {
    selectedBtn.classList.add('wrong');
    audio.playNodalReached(); // dramatic wrong sound
  }

  // Disable all options and reveal correct answer
  const allBtns = document.querySelectorAll('.quiz-option-btn');
  allBtns.forEach(btn => {
    btn.classList.add('disabled');
    const letter = btn.querySelector('.option-letter').textContent;
    if (letter === q.answer && !isCorrect) {
      btn.classList.add('correct-reveal');
    }
  });

  // Show feedback
  const feedback = document.getElementById('quiz-feedback');
  document.getElementById('quiz-feedback-icon').textContent =
    isCorrect ? '✅' : '❌';
  document.getElementById('quiz-feedback-text').textContent =
    isCorrect ? 'Chính xác!' : `Sai rồi! Đáp án đúng: ${q.answer}`;
  document.getElementById('quiz-feedback-text').style.color =
    isCorrect ? 'var(--accent-green)' : '#ef4444';
  document.getElementById('quiz-explanation').textContent = q.explanation;

  // Update next button text
  const isLast = quizCurrentQuestion >= level.questions.length - 1;
  document.getElementById('btn-quiz-next').textContent =
    isLast ? 'Xem kết quả →' : 'Câu tiếp theo →';

  feedback.classList.add('visible');

  // Update score
  document.getElementById('quiz-score').textContent =
    `⭐ ${quizScore}/${quizCurrentQuestion + 1}`;
}

function quizNextQuestion() {
  const level = QUIZ_LEVELS[quizCurrentLevel];
  quizCurrentQuestion++;

  if (quizCurrentQuestion >= level.questions.length) {
    showQuizResult();
  } else {
    showQuizQuestion();
  }
}

function showQuizResult() {
  const level = QUIZ_LEVELS[quizCurrentLevel];
  const total = level.questions.length;
  const percent = Math.round((quizScore / total) * 100);

  showScreen('quiz-result-screen');
  audio.playSuccess();

  // Stars
  let stars = '';
  if (percent >= 90) stars = '⭐⭐⭐';
  else if (percent >= 70) stars = '⭐⭐';
  else if (percent >= 50) stars = '⭐';
  else stars = '💪';

  document.getElementById('quiz-result-stars').textContent = stars;
  document.getElementById('score-correct').textContent = quizScore;
  document.getElementById('score-total').textContent = total;
  document.getElementById('quiz-result-percent').textContent = `${percent}%`;

  // Badge with level info
  document.getElementById('quiz-result-badge').textContent =
    `${level.icon} ${level.name} — KẾT QUẢ`;
  document.getElementById('quiz-result-badge').style.borderColor = level.borderColor;
  document.getElementById('quiz-result-badge').style.color = level.color;

  // Message
  let message = '';
  if (percent === 100) message = '"Hoàn hảo! Bạn đã nắm vững kiến thức phép biện chứng duy vật!"';
  else if (percent >= 80) message = '"Xuất sắc! Kiến thức triết học của bạn rất vững vàng."';
  else if (percent >= 60) message = '"Khá tốt! Hãy ôn lại thêm để đạt điểm cao hơn."';
  else if (percent >= 40) message = '"Cần cố gắng thêm! Hãy đọc lại lý thuyết và thử lại."';
  else message = '"Đừng nản chí! Mọi sự tích lũy về lượng sẽ dẫn đến thay đổi về chất."';
  document.getElementById('quiz-result-message').textContent = message;

  // Next level button
  const nextLevel = (quizCurrentLevel + 1) % QUIZ_LEVELS.length;
  document.getElementById('btn-quiz-next-level').textContent =
    `${QUIZ_LEVELS[nextLevel].icon} ${QUIZ_LEVELS[nextLevel].name} →`;

  // Fill progress to 100%
  document.getElementById('quiz-progress-fill').style.width = '100%';
}

// =============================================
// BACKGROUND MUSIC (External File)
// =============================================
function loadBGM() {
  // Try to load background music from bgm/ folder
  // Supported formats: mp3, ogg, wav
  const formats = ['mp3', 'ogg', 'wav', 'm4a'];
  let found = false;

  for (const ext of formats) {
    const testAudio = new Audio();
    testAudio.src = `bgm/background.${ext}`;
    testAudio.addEventListener('canplaythrough', () => {
      if (!found) {
        found = true;
        bgmElement = testAudio;
        bgmElement.loop = true;
        bgmElement.volume = 0.35;
        console.log(`🎵 BGM loaded: bgm/background.${ext}`);
      }
    }, { once: true });
    testAudio.addEventListener('error', () => {}, { once: true });
    testAudio.load();
  }
}

function playBGM() {
  if (bgmElement) {
    bgmElement.play().catch(() => {});
  }
}

function stopBGM() {
  if (bgmElement) {
    bgmElement.pause();
    bgmElement.currentTime = 0;
  }
}

// =============================================
// INITIALIZE
// =============================================
initScene();
setupUI();
loadBGM();

// Start BGM on very first user click (intro screen)
document.addEventListener('click', function firstClick() {
  audio.init();
  playBGM();
  document.removeEventListener('click', firstClick);
}, { once: true });

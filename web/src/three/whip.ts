import * as THREE from "three";

/**
 * 휘핑크림과 소스(카라멜·초코)의 모양. 한 번만 만들어서 계속 쓴다.
 * 좌표는 휘핑 바닥이 y=0이다. 컵 쪽에서 수면 높이에 맞춰 올려 둔다.
 */

// 단(段)별 [아래 반지름, 위 반지름, 높이, 볼록한 정도]
const TIERS: Array<[number, number, number, number]> = [
  [0.62, 0.5, 0.26, 0.1],
  [0.5, 0.34, 0.22, 0.09],
  [0.34, 0.12, 0.22, 0.07],
];

/** 휘핑의 단면(반지름, 높이) */
function profile(): THREE.Vector2[] {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(0.6, 0)];
  let y = 0;
  for (const [r0, r1, h, bulge] of TIERS) {
    for (let i = 1; i <= 12; i++) {
      const t = i / 12;
      pts.push(new THREE.Vector2(r0 + (r1 - r0) * t + bulge * Math.sin(t * Math.PI), y + h * t));
    }
    y += h;
  }
  // 끝이 살짝 말린 뿔
  pts.push(new THREE.Vector2(0.08, y + 0.07), new THREE.Vector2(0.03, y + 0.12), new THREE.Vector2(0, y + 0.15));
  return pts;
}

export const WHIP_HEIGHT = TIERS.reduce((s, t) => s + t[2], 0) + 0.15;

let whipGeo: THREE.BufferGeometry | null = null;
let profilePts: THREE.Vector2[] | null = null;

export function getWhipGeometry(): THREE.BufferGeometry {
  if (whipGeo) return whipGeo;
  profilePts = profile();
  const geo = new THREE.LatheGeometry(profilePts, 64);
  // 짤주머니로 짠 것처럼 결을 준다: 각도와 높이에 따라 반지름을 살짝 흔든다
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const k = 1 + 0.045 * Math.sin(Math.atan2(z, x) * 14 + y * 12);
    pos.setXYZ(i, x * k, y, z * k);
  }
  geo.computeVertexNormals();
  return (whipGeo = geo);
}

/** 높이 y에서 휘핑의 반지름 */
function radiusAt(y: number): number {
  const pts = profilePts ?? (getWhipGeometry(), profilePts!);
  for (let i = 1; i < pts.length; i++) {
    if (pts[i].y >= y) {
      const a = pts[i - 1];
      const b = pts[i];
      const t = b.y === a.y ? 0 : (y - a.y) / (b.y - a.y);
      return a.x + (b.x - a.x) * t;
    }
  }
  return 0;
}

let spiralGeo: THREE.TubeGeometry | null = null;
const SPIRAL_SEGMENTS = 220;
const RADIAL = 6;

/** 휘핑 위를 나선으로 도는 소스 */
export function getSpiralGeometry(): THREE.TubeGeometry {
  if (spiralGeo) return spiralGeo;
  const pts: THREE.Vector3[] = [];
  const N = 90;
  const y0 = 0.1;
  const y1 = WHIP_HEIGHT - 0.12;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const y = y0 + (y1 - y0) * u;
    const a = u * Math.PI * 2 * 3.4 + Math.sin(u * 9) * 0.25;
    const r = radiusAt(y) * 1.03 + 0.012;
    pts.push(new THREE.Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
  }
  return (spiralGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), SPIRAL_SEGMENTS, 0.022, RADIAL, false));
}

/** 튜브를 처음부터 frac(0~1)만큼만 그린다 (소스가 그려지는 효과) */
export function setReveal(geo: THREE.TubeGeometry, frac: number) {
  const segs = geo.parameters.tubularSegments;
  const per = geo.parameters.radialSegments * 6;
  geo.setDrawRange(0, Math.floor(Math.max(0, Math.min(1, frac)) * segs) * per);
}

let scoopGeo: THREE.BufferGeometry | null = null;

/** 스무디 위에 얹는 한 스쿱 (살짝 울퉁불퉁한 공) */
export function getScoopGeometry(): THREE.BufferGeometry {
  if (scoopGeo) return scoopGeo;
  const geo = new THREE.SphereGeometry(0.42, 44, 30);
  const pos = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const bump = 1 + 0.035 * Math.sin(x * 11 + z * 7) * Math.cos(y * 9 + x * 5) + 0.02 * Math.sin(y * 17 + z * 13);
    // 아랫부분은 컵 안으로 눌려 평평하게
    pos.setXYZ(i, x * bump, y < -0.2 ? -0.2 + (y + 0.2) * 0.3 : y * bump, z * bump);
  }
  geo.computeVertexNormals();
  return (scoopGeo = geo);
}

let swirlTex: THREE.CanvasTexture | null = null;

/**
 * 블루베리처럼 아래가 진하고 위로 갈수록 연해지는 스무디용 질감 (흰 줄이 섞인 진한 바닥).
 * 흑백 값이 음료 색에 곱해진다. 위쪽 행이 컵 윗부분이다.
 */
export function getSwirlTexture(): THREE.CanvasTexture {
  if (swirlTex) return swirlTex;
  const W = 128;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const img = g.createImageData(W, H);
  const smooth = (a: number, b: number, x: number) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let y = 0; y < H; y++) {
    const t = y / (H - 1); // 0 위 → 1 아래
    for (let x = 0; x < W; x++) {
      const u = (x / W) * Math.PI * 2; // 가로로 이어지게 주기 함수만 쓴다
      const edge = 0.5 + 0.07 * Math.sin(u * 3 + t * 5) + 0.05 * Math.sin(u * 7 - t * 9) + 0.03 * Math.sin(u * 13 + t * 17);
      const dark = smooth(edge - 0.1, edge + 0.22, t);
      const streak = Math.pow(Math.max(0, Math.sin(u * 3 + t * 16 + 1.6 * Math.sin(u * 2 + t * 4))), 3); // 진한 곳에 섞인 흰 줄(비스듬한 결)
      const v = 1 - 0.74 * dark + 0.3 * streak * dark;
      const o = (y * W + x) * 4;
      const b = Math.max(0, Math.min(255, Math.round(v * 255)));
      img.data[o] = img.data[o + 1] = img.data[o + 2] = b;
      img.data[o + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return (swirlTex = tex);
}

let liquidTex: THREE.CanvasTexture | null = null;

/** 모든 음료에 깔리는 세로 명암: 위는 밝고 아래는 깊다. 단색 판처럼 밋밋해 보이지 않게 한다 (흑백 값이 음료 색에 곱해진다). */
export function getLiquidTexture(): THREE.CanvasTexture {
  if (liquidTex) return liquidTex;
  const H = 256;
  const c = document.createElement("canvas");
  c.width = 4;
  c.height = H;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.3, "#f4f4f4");
  grad.addColorStop(1, "#9c9c9c");
  g.fillStyle = grad;
  g.fillRect(0, 0, 4, H);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return (liquidTex = t);
}

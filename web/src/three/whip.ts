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

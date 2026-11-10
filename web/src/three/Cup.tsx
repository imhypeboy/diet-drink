"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { DrinkLook } from "@/lib/types";
import { clamp01, easeInCubic, easeInOutCubic, easeOutBack, easeOutCubic, now } from "./anim";
import { getLiquidTexture, getScoopGeometry, getSpiralGeometry, getSwirlTexture, getWhipGeometry, setReveal } from "./whip";

const WHITE = new THREE.Color("#ffffff");

/**
 * 컵 모양(Blender에서 만든 glTF: tools/blender/build_cups.py)과 그 안쪽 치수.
 * 음료(액체·거품·휘핑·소스)는 안쪽 치수에 맞춰 코드가 그린다.
 * ice = 두툼한 유리잔 + 빨대 + 얼음, hot = 손잡이 달린 유리 머그(김이 오름).
 */
interface Vessel {
  url: string;
  bottom: number; // 안쪽 바닥 높이
  height: number; // 안쪽 높이(바닥~림)
  rBottom: number; // 안쪽 반지름(아래)
  rTop: number; // 안쪽 반지름(위)
}
const VESSELS: Record<"ice" | "hot", Vessel> = {
  ice: { url: "/models/cup-ice.glb", bottom: 0.18, height: 2.02, rBottom: 0.55, rTop: 0.71 },
  hot: { url: "/models/cup-hot.glb", bottom: 0.12, height: 1.88, rBottom: 0.66, rTop: 0.74 },
};
const HOT_YAW = -0.85; // 머그 손잡이가 오른쪽 앞을 향하게
const FULL = 0.82; // 기본 채움 비율
const TOP_BAND = 0.3; // 위층(거품) 두께

const innerRadiusAt = (v: Vessel, y: number) => v.rBottom + ((v.rTop - v.rBottom) * (y - v.bottom)) / v.height;

useGLTF.preload(VESSELS.ice.url);
useGLTF.preload(VESSELS.hot.url);

/** 수증기 한 덩이: 가장자리가 부드럽게 풀리는 둥근 구름 (여러 개를 겹쳐 뭉게뭉게 보이게 한다) */
let steamTex: THREE.CanvasTexture | null = null;
function getSteamTexture(): THREE.CanvasTexture {
  if (steamTex) return steamTex;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,0.95)");
  grad.addColorStop(0.45, "rgba(255,255,255,0.55)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  return (steamTex = new THREE.CanvasTexture(c));
}

/** 위로 올라갈수록 커지고 옅어지며 살짝 좌우로 흔들리는 덩이들 [x, y, 크기, 투명도] */
const PUFFS: [number, number, number, number][] = [
  [-0.05, 0.1, 0.42, 0.62],
  [0.12, 0.38, 0.5, 0.55],
  [-0.1, 0.68, 0.6, 0.46],
  [0.14, 1.0, 0.72, 0.36],
  [-0.06, 1.34, 0.84, 0.24],
];

interface Props {
  look: DrinkLook;
  menuKey: string;
  pulseKey: number;
  reducedMotion: boolean;
}

/** 메뉴 전환: 비우기 → 회전 → 새 음료 채우기 / 옵션 변경: 살짝 출렁 */
export function Cup({ look, menuKey, pulseKey, reducedMotion }: Props) {
  const invalidate = useThree((st) => st.invalidate);
  const group = useRef<THREE.Group>(null);
  const surface = useRef<THREE.Mesh>(null);
  const drizzle = useRef<THREE.Group>(null);
  const iceVessel = useRef<THREE.Group>(null);
  const hotVessel = useRef<THREE.Group>(null);
  const liquidMesh = useRef<THREE.Mesh>(null);
  const bandMesh = useRef<THREE.Mesh>(null);
  const steam = useRef<THREE.Group>(null);
  const vesselNow = useRef<"ice" | "hot" | null>(null);
  const whipRef = useRef<THREE.Group>(null);
  const scoopRef = useRef<THREE.Group>(null);
  const swirlOn = useRef(false);

  const liquidMat = useRef<THREE.MeshPhysicalMaterial>(null);
  const topMat = useRef<THREE.MeshStandardMaterial>(null);
  const surfaceMat = useRef<THREE.MeshStandardMaterial>(null);

  // 클리핑 평면(월드 좌표)
  const planes = useMemo(
    () => ({
      liquidTop: new THREE.Plane(new THREE.Vector3(0, -1, 0), 0),
      bandTop: new THREE.Plane(new THREE.Vector3(0, -1, 0), 0),
      bandBottom: new THREE.Plane(new THREE.Vector3(0, 1, 0), 0),
    }),
    [],
  );

  // 애니메이션 상태
  const state = useRef({
    from: look,
    to: look,
    switchAt: -Infinity,
    pulseAt: -Infinity,
    fromColor: new THREE.Color(look.liquid),
    toColor: new THREE.Color(look.liquid),
    fromTop: new THREE.Color(look.top ?? look.liquid),
    toTop: new THREE.Color(look.top ?? look.liquid),
    hasTop: !!look.top,
    showDrizzle: !!look.drizzle,
    iced: look.iced,
    hot: !!look.hot,
  });

  const firstMenu = useRef(true);
  useEffect(() => {
    const s = state.current;
    if (firstMenu.current) {
      firstMenu.current = false;
      // 첫 화면: 빈 컵에서 채워지며 시작
      s.switchAt = reducedMotion ? -Infinity : now() - 546;
      invalidate();
      return;
    }
    s.from = s.to;
    s.to = look;
    s.fromColor.set(s.from.liquid);
    s.toColor.set(look.liquid);
    s.fromTop.set(s.from.top ?? s.from.liquid);
    s.toTop.set(look.top ?? look.liquid);
    s.switchAt = reducedMotion ? -Infinity : now();
    invalidate();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuKey]);

  useEffect(() => {
    if (pulseKey > 0 && !reducedMotion) {
      state.current.pulseAt = now();
      invalidate();
    }
  }, [pulseKey, reducedMotion, invalidate]);

  // 휘핑·소스: 모양은 한 번만 만들어 공유한다
  const whipGeo = useMemo(getWhipGeometry, []);
  const scoopGeo = useMemo(getScoopGeometry, []);
  const swirlTex = useMemo(getSwirlTexture, []);
  const liquidTex = useMemo(getLiquidTexture, []);
  const spiralGeo = useMemo(getSpiralGeometry, []);
  const sauceMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#3a2216", roughness: 0.28 }), []);
  const sauceColor = useMemo(() => new THREE.Color(), []);

  const tmpColor = useMemo(() => new THREE.Color(), []);
  const tmpVec = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const s = state.current;
    const g = group.current;
    if (!g) return;

    const SWITCH_MS = 1300;
    const p = clamp01((now() - s.switchAt) / SWITCH_MS);
    const draining = p < 0.42;

    // 채움 레벨
    let fill: number;
    if (p >= 1) fill = FULL;
    else if (draining) fill = FULL - (FULL - 0.04) * easeInOutCubic(p / 0.42);
    else fill = 0.04 + (FULL - 0.04) * easeOutCubic((p - 0.42) / 0.58);

    // 비우기가 끝나는 순간 새 음료 모양으로 교체
    const cur = draining ? s.from : s.to;
    s.hasTop = !!cur.top;
    s.showDrizzle = !!cur.drizzle;
    s.iced = cur.iced && !cur.hot;
    s.hot = !!cur.hot;
    const V = s.hot ? VESSELS.hot : VESSELS.ice;

    // 컵 모양 교체: 비우기가 끝나는 순간 한 번만 (재질은 공유하므로 모양만 바꾼다)
    const want = s.hot ? "hot" : "ice";
    if (vesselNow.current !== want) {
      vesselNow.current = want;
      if (iceVessel.current) iceVessel.current.visible = !s.hot;
      if (hotVessel.current) hotVessel.current.visible = s.hot;
      if (liquidMesh.current) {
        liquidMesh.current.geometry = liquidGeos[want];
        liquidMesh.current.position.y = V.bottom + V.height / 2;
      }
      if (bandMesh.current) {
        bandMesh.current.geometry = bandGeos[want];
        bandMesh.current.position.y = V.bottom + V.height / 2;
      }
    }

    // 회전 + 살짝 점프
    const spin = p < 1 ? easeInOutCubic(p) * Math.PI * 2 : 0;
    g.rotation.y = spin;
    const hop = p < 1 ? Math.sin(p * Math.PI) * 0.18 : 0;

    // 옵션 변경 시 출렁
    const q = clamp01((now() - s.pulseAt) / 650);
    const wobble = q < 1 ? Math.sin(q * Math.PI * 4) * (1 - q) * 0.06 : 0;
    g.position.y = hop;
    g.rotation.z = wobble;

    // 색
    const color = draining ? s.fromColor : s.toColor;
    const top = draining ? s.fromTop : s.toTop;
    liquidMat.current?.color.copy(color);
    liquidMat.current?.emissive.copy(color); // 속에서 은은히 번지는 색: 그림자 쪽이 회색으로 죽지 않게
    // 블루베리처럼 바닥이 진한 질감은 바뀔 때만 적용한다 (재컴파일 방지)
    const wantSwirl = !!cur.swirl;
    if (liquidMat.current && swirlOn.current !== wantSwirl) {
      liquidMat.current.map = wantSwirl ? swirlTex : liquidTex;
      liquidMat.current.needsUpdate = true;
      swirlOn.current = wantSwirl;
    }
    topMat.current?.color.copy(top);
    surfaceMat.current?.color.copy(s.hasTop ? top : tmpColor.copy(color).lerp(WHITE, 0.14));

    // 클리핑 평면을 월드 좌표로 갱신
    const levelY = V.bottom + V.height * fill;
    const band = s.hasTop ? Math.min(TOP_BAND, V.height * fill * 0.5) : 0;
    g.updateMatrixWorld();
    const worldLevel = tmpVec.set(0, levelY, 0).applyMatrix4(g.matrixWorld).y;
    const worldBandBottom = tmpVec.set(0, levelY - band, 0).applyMatrix4(g.matrixWorld).y;
    planes.liquidTop.constant = s.hasTop ? worldBandBottom : worldLevel;
    planes.bandTop.constant = worldLevel;
    planes.bandBottom.constant = -worldBandBottom;
    if (topMat.current) topMat.current.visible = s.hasTop;

    // 수면 디스크
    if (surface.current) {
      const r = innerRadiusAt(V, levelY) * 0.985;
      surface.current.position.y = levelY;
      surface.current.scale.set(r, r, 1);
    }

    // 드리즐
    if (drizzle.current) {
      drizzle.current.visible = s.showDrizzle && fill > 0.5;
      drizzle.current.position.y = levelY + 0.012;
      const sc = innerRadiusAt(V, levelY) * 0.8;
      drizzle.current.scale.set(sc, 1, sc);
    }

    // 얼음: 수면을 따라 떠 있음
    for (const n of iceNodes) {
      n.node.visible = s.iced && fill > 0.15;
      n.node.position.y = levelY - 0.12 + n.baseY;
    }

    // 김: 뜨거운 음료에만, 수면 위에 둔다 (움직이지 않는 정지 연출이라 프레임을 쓰지 않는다)
    if (steam.current) {
      steam.current.visible = s.hot && fill > 0.5 && !draining;
      steam.current.position.y = levelY + (s.hasTop ? 0.3 : 0.15);
    }

    // 휘핑크림과 소스: 컵이 다 찰 때쯤 얹히고(살짝 넘쳤다 돌아옴), 그 뒤에 소스가 그려진다.
    // 이 두 동작이 이 장면에서 유일하게 일부러 눈에 띄게 둔 움직임이다.
    const T = now() - s.switchAt; // 전환 시작 후 경과 시간(ms)
    const wGroup = whipRef.current;
    if (wGroup) {
      const hasWhip = !!cur.whip;
      let wScale = 0;
      if (hasWhip) {
        wScale = draining ? 1 - easeInCubic(clamp01(p / 0.3)) : easeOutBack(clamp01((T - 1000) / 450));
      }
      wGroup.visible = hasWhip && wScale > 0.001;
      wGroup.position.y = levelY - 0.03;
      wGroup.scale.set(wScale, wScale, wScale);

      // 스쿱: 휘핑과 같은 타이밍으로 얹힌다
      const scoop = scoopRef.current;
      if (scoop) {
        const hasScoop = !!cur.scoop;
        const sScale = hasScoop ? (draining ? 1 - easeInCubic(clamp01(p / 0.3)) : easeOutBack(clamp01((T - 1000) / 450))) : 0;
        scoop.visible = hasScoop && sScale > 0.001;
        scoop.position.y = levelY - 0.05;
        scoop.scale.set(sScale, sScale, sScale);
      }

      const sauce = hasWhip ? cur.sauce : undefined;
      const reveal = sauce ? (draining ? 1 : clamp01((T - 1350) / 550)) : 0;
      if (sauce) sauceMat.color.copy(sauceColor.set(sauce));
      setReveal(spiralGeo, reveal);
    }

    // 움직임이 남아 있을 때만 다음 프레임을 요청한다 (frameloop="demand")
    if (p < 1 || q < 1 || (T < 1900 && (s.to.whip || s.from.whip || s.to.scoop || s.from.scoop))) invalidate();
  });

  // 음료 본체·위층(거품) 원통: 컵 안쪽 치수에 맞춰 컵 모양마다 하나씩 만든다
  const liquidGeos = useMemo(() => {
    const mk = (v: Vessel, grow: number) => new THREE.CylinderGeometry(v.rTop - grow, v.rBottom - grow, v.height, 64, 1, true);
    return { ice: mk(VESSELS.ice, 0.005), hot: mk(VESSELS.hot, 0.005) };
  }, []);
  const bandGeos = useMemo(() => {
    const mk = (v: Vessel) => new THREE.CylinderGeometry(v.rTop - 0.004, v.rBottom - 0.004, v.height, 64, 1, true);
    return { ice: mk(VESSELS.ice), hot: mk(VESSELS.hot) };
  }, []);

  // Blender 모델: 이름으로 재질을 입힌다 (Glass* = 투명 유리, Ice_* = 얼음, Straw = 빨대)
  const iceGltf = useGLTF(VESSELS.ice.url);
  const hotGltf = useGLTF(VESSELS.hot.url);
  const glassMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        roughness: 0.04,
        clearcoat: 1,
        clearcoatRoughness: 0.05,
        transparent: true,
        opacity: 0.2,
        ior: 1.45,
        specularIntensity: 1.3,
        side: THREE.DoubleSide,
        depthWrite: false,
        envMapIntensity: 2.8,
      }),
    [],
  );
  const iceMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#eef7fb", roughness: 0.08, transparent: true, opacity: 0.55, clearcoat: 1, depthWrite: false }),
    [],
  );
  const strawMat = useMemo(() => new THREE.MeshStandardMaterial({ color: "#1f6f68", roughness: 0.45 }), []);
  const iceNodes = useMemo(() => {
    const nodes: { node: THREE.Object3D; baseY: number }[] = [];
    for (const gltf of [iceGltf, hotGltf]) {
      gltf.scene.traverse((o) => {
        const mesh = o as THREE.Mesh;
        if (!mesh.isMesh) return;
        if (o.name.startsWith("Glass")) {
          mesh.material = glassMat;
          mesh.renderOrder = 3;
        } else if (o.name.startsWith("Ice_")) {
          mesh.material = iceMat;
          mesh.renderOrder = 2;
          nodes.push({ node: o, baseY: o.position.y });
        } else if (o.name.startsWith("Straw")) {
          mesh.material = strawMat;
        }
      });
    }
    return nodes;
  }, [iceGltf, hotGltf, glassMat, iceMat, strawMat]);
  const steamTexture = useMemo(getSteamTexture, []);

  const drizzleGeo = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 60; i++) {
      const t = i / 60;
      const x = -0.9 + t * 1.8;
      const z = Math.sin(t * Math.PI * 5) * 0.55 * Math.sqrt(Math.max(0, 1 - x * x));
      pts.push(new THREE.Vector3(x, 0, z));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.035, 8, false);
  }, []);

  const icePositions: [number, number, number][] = [
    [-0.22, 0, 0.1],
    [0.2, 0, -0.18],
    [0.08, 0, 0.3],
  ];

  return (
    <group ref={group}>
      {/* 음료 본체 (모양은 컵에 따라 useFrame에서 바꾼다) */}
      <mesh ref={liquidMesh} geometry={liquidGeos.ice} position={[0, VESSELS.ice.bottom + VESSELS.ice.height / 2, 0]} renderOrder={1}>
        <meshPhysicalMaterial
          ref={liquidMat}
          map={liquidTex}
          roughness={0.3}
          clearcoat={0.4}
          clearcoatRoughness={0.25}
          emissiveIntensity={0.06}
          side={THREE.DoubleSide}
          clippingPlanes={[planes.liquidTop]}
        />
      </mesh>
      {/* 위층(거품·크림) */}
      <mesh ref={bandMesh} geometry={bandGeos.ice} position={[0, VESSELS.ice.bottom + VESSELS.ice.height / 2, 0]} renderOrder={1}>
        <meshStandardMaterial
          ref={topMat}
          roughness={0.8}
          side={THREE.DoubleSide}
          clippingPlanes={[planes.bandTop, planes.bandBottom]}
        />
      </mesh>
      {/* 바닥 */}
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.6, 48]} />
        <meshStandardMaterial color="#000" transparent opacity={0.08} />
      </mesh>
      {/* 수면 */}
      <mesh ref={surface} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
        <circleGeometry args={[1, 64]} />
        <meshStandardMaterial ref={surfaceMat} roughness={0.25} />
      </mesh>
      {/* 드리즐 */}
      <group ref={drizzle}>
        <mesh geometry={drizzleGeo}>
          <meshStandardMaterial color={look.drizzle ?? "#a8621e"} roughness={0.3} />
        </mesh>
      </group>
      {/* 휘핑크림 + 휘핑 위에 두른 소스 */}
      <group ref={whipRef} visible={false}>
        <mesh geometry={whipGeo}>
          <meshStandardMaterial color="#fffaf0" roughness={0.55} />
        </mesh>
        <mesh geometry={spiralGeo} material={sauceMat} />
      </group>
      {/* 요거트스무디 위의 한 스쿱 */}
      <group ref={scoopRef} visible={false}>
        <mesh geometry={scoopGeo} position={[0, 0.26, 0]}>
          <meshStandardMaterial color="#fbf7ef" roughness={0.72} />
        </mesh>
      </group>
      {/* 컵(아이스): 유리잔 + 빨대 + 얼음 / 컵(핫): 유리 머그. 모두 Blender 모델 */}
      <group ref={iceVessel}>
        <primitive object={iceGltf.scene} />
      </group>
      <group ref={hotVessel} visible={false} rotation={[0, HOT_YAW, 0]}>
        <primitive object={hotGltf.scene} />
      </group>
      {/* 김 (핫) */}
      <group ref={steam} visible={false}>
        {PUFFS.map(([x, y, size, o], i) => (
          <sprite key={i} position={[x, y, 0]} scale={[size, size, 1]}>
            <spriteMaterial map={steamTexture} color="#9fabbf" transparent opacity={o} depthWrite={false} />
          </sprite>
        ))}
      </group>
    </group>
  );
}

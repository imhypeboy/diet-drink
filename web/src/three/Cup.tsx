"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { DrinkLook } from "@/lib/types";
import { clamp01, easeInCubic, easeInOutCubic, easeOutBack, easeOutCubic, now } from "./anim";
import { getScoopGeometry, getSpiralGeometry, getSwirlTexture, getWhipGeometry, setReveal } from "./whip";

// 컵 치수(로컬 좌표)
const BOTTOM = 0.12;
const HEIGHT = 2.08;
const R_BOTTOM = 0.55;
const R_TOP = 0.71;
const FULL = 0.82; // 기본 채움 비율
const TOP_BAND = 0.3; // 위층(거품) 두께

const innerRadiusAt = (y: number) => R_BOTTOM + ((R_TOP - R_BOTTOM) * (y - BOTTOM)) / HEIGHT;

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
  const ice = useRef<THREE.Group>(null);
  const whipRef = useRef<THREE.Group>(null);
  const scoopRef = useRef<THREE.Group>(null);
  const swirlOn = useRef(false);

  const liquidMat = useRef<THREE.MeshStandardMaterial>(null);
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
    s.iced = cur.iced;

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
    // 블루베리처럼 바닥이 진한 질감은 바뀔 때만 적용한다 (재컴파일 방지)
    const wantSwirl = !!cur.swirl;
    if (liquidMat.current && swirlOn.current !== wantSwirl) {
      liquidMat.current.map = wantSwirl ? swirlTex : null;
      liquidMat.current.needsUpdate = true;
      swirlOn.current = wantSwirl;
    }
    topMat.current?.color.copy(top);
    surfaceMat.current?.color.copy(s.hasTop ? top : tmpColor.copy(color));

    // 클리핑 평면을 월드 좌표로 갱신
    const levelY = BOTTOM + HEIGHT * fill;
    const band = s.hasTop ? Math.min(TOP_BAND, HEIGHT * fill * 0.5) : 0;
    g.updateMatrixWorld();
    const worldLevel = tmpVec.set(0, levelY, 0).applyMatrix4(g.matrixWorld).y;
    const worldBandBottom = tmpVec.set(0, levelY - band, 0).applyMatrix4(g.matrixWorld).y;
    planes.liquidTop.constant = s.hasTop ? worldBandBottom : worldLevel;
    planes.bandTop.constant = worldLevel;
    planes.bandBottom.constant = -worldBandBottom;
    if (topMat.current) topMat.current.visible = s.hasTop;

    // 수면 디스크
    if (surface.current) {
      const r = innerRadiusAt(levelY) * 0.985;
      surface.current.position.y = levelY;
      surface.current.scale.set(r, r, 1);
    }

    // 드리즐
    if (drizzle.current) {
      drizzle.current.visible = s.showDrizzle && fill > 0.5;
      drizzle.current.position.y = levelY + 0.012;
      const sc = innerRadiusAt(levelY) * 0.8;
      drizzle.current.scale.set(sc, 1, sc);
    }

    // 얼음: 수면을 따라 떠 있음
    if (ice.current) {
      ice.current.visible = s.iced && fill > 0.15;
      ice.current.position.y = levelY - 0.12;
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

  // 유리컵 단면(Lathe)
  const glassGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, BOTTOM),
      new THREE.Vector2(R_BOTTOM + 0.01, BOTTOM),
      new THREE.Vector2(R_TOP + 0.02, BOTTOM + HEIGHT),
      new THREE.Vector2(R_TOP + 0.07, BOTTOM + HEIGHT),
      new THREE.Vector2(R_BOTTOM + 0.07, 0),
      new THREE.Vector2(0, 0),
    ];
    return new THREE.LatheGeometry(pts, 72);
  }, []);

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
      {/* 음료 본체 */}
      <mesh position={[0, BOTTOM + HEIGHT / 2, 0]} renderOrder={1}>
        <cylinderGeometry args={[R_TOP - 0.005, R_BOTTOM - 0.005, HEIGHT, 64, 1, true]} />
        <meshStandardMaterial
          ref={liquidMat}
          roughness={0.35}
          side={THREE.DoubleSide}
          clippingPlanes={[planes.liquidTop]}
        />
      </mesh>
      {/* 위층(거품·크림) */}
      <mesh position={[0, BOTTOM + HEIGHT / 2, 0]} renderOrder={1}>
        <cylinderGeometry args={[R_TOP - 0.004, R_BOTTOM - 0.004, HEIGHT, 64, 1, true]} />
        <meshStandardMaterial
          ref={topMat}
          roughness={0.8}
          side={THREE.DoubleSide}
          clippingPlanes={[planes.bandTop, planes.bandBottom]}
        />
      </mesh>
      {/* 바닥 */}
      <mesh position={[0, BOTTOM + 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[R_BOTTOM, 48]} />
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
      {/* 얼음 */}
      <group ref={ice}>
        {icePositions.map((p, i) => (
          <group key={i} position={p}>
            <RoundedBox args={[0.34, 0.34, 0.34]} radius={0.06} rotation={[0.3 * i, 0.7 * i, 0.2]}>
              <meshPhysicalMaterial
                color="#eef7fb"
                roughness={0.08}
                transparent
                opacity={0.55}
                clearcoat={1}
                depthWrite={false}
              />
            </RoundedBox>
          </group>
        ))}
      </group>
      {/* 빨대 */}
      <mesh position={[0.3, 1.75, -0.12]} rotation={[0.08, 0, -0.2]}>
        <cylinderGeometry args={[0.055, 0.055, 2.9, 20]} />
        <meshStandardMaterial color="#1f6f68" roughness={0.45} />
      </mesh>
      {/* 유리 */}
      <mesh geometry={glassGeo} renderOrder={3}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.04}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.05}
          transparent
          opacity={0.22}
          side={THREE.DoubleSide}
          depthWrite={false}
          envMapIntensity={1.6}
        />
      </mesh>
      {/* 림 하이라이트 */}
      <mesh position={[0, BOTTOM + HEIGHT, 0]} rotation={[Math.PI / 2, 0, 0]} renderOrder={4}>
        <torusGeometry args={[R_TOP + 0.045, 0.022, 12, 96]} />
        <meshPhysicalMaterial color="#ffffff" transparent opacity={0.55} roughness={0.05} clearcoat={1} />
      </mesh>
    </group>
  );
}

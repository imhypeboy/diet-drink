"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Suspense, useState } from "react";
import * as THREE from "three";
import type { DrinkLook } from "@/lib/types";
import { Cup } from "./Cup";
import { SugarPile } from "./SugarPile";

export interface SugarSceneProps {
  look: DrinkLook;
  menuKey: string;
  cubes: number;
  pulseKey: number;
  reducedMotion: boolean;
}

/** 화면 비율에 따라 컵·각설탕 배치를 바꿈 (세로 화면이면 좁게) */
function Layout({ look, menuKey, cubes, pulseKey, reducedMotion }: SugarSceneProps) {
  const { size } = useThree();
  const aspect = size.width / size.height;
  const portrait = aspect < 1.1;
  const scale = portrait ? 0.86 : 1;
  const y = portrait ? -1.3 : -1.1;

  // 화면 가로 폭(월드 좌표, 카메라 fov 34°·거리 7.2 기준)에 비례해 배치한다.
  // 컵은 오른쪽(폭의 80% 지점), 각설탕은 그 왼쪽(44% 지점). 왼쪽 위의 글자와 겹치지 않는다.
  const halfW = Math.tan((17 * Math.PI) / 180) * 7.2 * aspect;
  const cupR = (look.hot ? 1.15 : 0.75) * scale; // 컵 + 빨대(핫은 손잡이)의 반폭(월드)
  const pileR = 0.5 * scale; // 각설탕 더미의 반폭(월드)
  const margin = 0.12;
  let cupW = Math.min(0.6 * halfW, halfW - cupR - margin);
  let pileW = Math.max(-0.12 * halfW, -halfW + pileR + margin);
  pileW = Math.min(pileW, cupW - cupR - pileR - margin); // 둘이 겹치지 않게
  cupW = Math.max(cupW, pileW + pileR + cupR + margin);
  const cupX = cupW / scale; // 그룹 안(local) 좌표로
  const pileX = pileW / scale;

  return (
    <group scale={scale} position={[0, y, 0]}>
      <group position={[cupX, 0, 0]}>
        <Cup look={look} menuKey={menuKey} pulseKey={pulseKey} reducedMotion={reducedMotion} />
      </group>
      <group position={[pileX, 0, 0.25]}>
        <SugarPile count={cubes} resetKey={menuKey} reducedMotion={reducedMotion} />
      </group>
      <ContactShadows position={[0, 0.001, 0]} opacity={0.5} scale={9} blur={2.4} far={3} resolution={256} color="#2a2f3d" />
    </group>
  );
}

/**
 * 모바일 우선 설정
 * - frameloop="demand": 움직임이 있을 때만 그린다. 가만히 있으면 GPU를 쓰지 않아 발열·배터리를 아낀다.
 * - 프레임이 떨어지면 해상도(dpr)를 1로 내린다.
 * - NeutralToneMapping: 색을 그대로 둔다(ACES는 음료 색을 탁하게 만들었다).
 */
export default function SugarScene(props: SugarSceneProps) {
  const [dpr, setDpr] = useState(2);

  return (
    <Canvas
      frameloop="demand"
      dpr={Math.min(dpr, 2)}
      camera={{ position: [0, 1.25, 7.2], fov: 34 }}
      gl={{ antialias: true, alpha: true, localClippingEnabled: true, powerPreference: "high-performance" }}
      onCreated={({ gl, camera }) => {
        gl.localClippingEnabled = true;
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 1.04;
        camera.lookAt(0, 0.15, 0);
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.4} />
      <directionalLight position={[-3, 6, 4]} intensity={2.0} color="#fff3e2" />
      <directionalLight position={[4, 2, -3]} intensity={1.0} color="#cfe6ff" />
      {/* 외부 HDR 없이 조명판으로 반사 환경을 만듦 */}
      <Environment resolution={256} frames={1}>
        {/* 위의 큰 면광: 수면과 윗면의 반짝임 */}
        <Lightformer form="rect" intensity={4} position={[0, 4, 3]} scale={[8, 2, 1]} />
        {/* 좌우의 길고 좁은 띠광: 유리 양쪽 가장자리를 따라 흐르는 세로 하이라이트 (제품 사진의 조명 방식) */}
        <Lightformer form="rect" intensity={7} position={[-4.2, 1, 2]} rotation-y={Math.PI / 2.4} scale={[0.9, 7, 1]} />
        <Lightformer form="rect" intensity={6} color="#e6f1ff" position={[4.4, 1, 1.5]} rotation-y={-Math.PI / 2.4} scale={[0.9, 7, 1]} />
        {/* 뒤쪽 따뜻한 빛: 윤곽에 은은한 테두리 광 */}
        <Lightformer form="rect" intensity={2.5} color="#ffe8cf" position={[0, 2, -5]} scale={[7, 3, 1]} />
        {/* 바닥 반사광: 컵 아래쪽이 어두워지지 않게 */}
        <Lightformer form="rect" intensity={0.8} position={[0, -3, 1]} rotation-x={-Math.PI / 2} scale={[10, 10, 1]} />
      </Environment>
      <Suspense fallback={null}>
        <Layout {...props} />
      </Suspense>
    </Canvas>
  );
}

"use client";

import { Canvas, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { useState } from "react";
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
  const portrait = size.width / size.height < 1.1;
  // 세로 화면: 왼쪽 위는 숫자 자리 → 컵은 오른쪽, 각설탕은 왼쪽 아래
  const cupX = portrait ? 0.78 : 0.95;
  const pileX = portrait ? -0.95 : -1.2;
  const scale = portrait ? 0.86 : 1;
  const y = portrait ? -1.3 : -1.1;
  // 컵과 각설탕 전체를 가운데에서 살짝 오른쪽으로: 왼쪽 글자와 겹치지 않고 컵이 시선의 중심에 놓인다
  const shiftX = portrait ? 0.3 : 0.45;

  return (
    <group scale={scale} position={[0, y, 0]}>
      <group position={[cupX + shiftX, 0, 0]}>
        <Cup look={look} menuKey={menuKey} pulseKey={pulseKey} reducedMotion={reducedMotion} />
      </group>
      <group position={[pileX + shiftX, 0, 0.25]}>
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
        gl.toneMappingExposure = 1.05;
        camera.lookAt(0, 0.15, 0);
      }}
    >
      <PerformanceMonitor onDecline={() => setDpr(1)} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[-3, 6, 4]} intensity={1.5} />
      <directionalLight position={[4, 2, -3]} intensity={0.5} color="#cfe6ff" />
      {/* 외부 HDR 없이 조명판으로 반사 환경을 만듦 */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#cfe8ff" position={[5, 1, -2]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} />
      </Environment>
      <Layout {...props} />
    </Canvas>
  );
}

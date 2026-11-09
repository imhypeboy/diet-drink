"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useRef } from "react";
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

  return (
    <group scale={scale} position={[0, y, 0]}>
      <group position={[cupX, 0, 0]}>
        <Cup look={look} menuKey={menuKey} pulseKey={pulseKey} reducedMotion={reducedMotion} />
      </group>
      <group position={[pileX, 0, 0.25]}>
        <SugarPile count={cubes} resetKey={menuKey} reducedMotion={reducedMotion} />
      </group>
      <ContactShadows position={[0, 0.001, 0]} opacity={0.32} scale={9} blur={2.6} far={3} resolution={512} color="#28405a" />
    </group>
  );
}

/** 포인터를 따라 카메라가 살짝 움직임 */
function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const target = useRef(new THREE.Vector3(0, 0.15, 0));
  useFrame(({ camera, pointer }, delta) => {
    const px = reducedMotion ? 0 : pointer.x * 0.55;
    const py = reducedMotion ? 0 : pointer.y * 0.25;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, px, 3, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, 1.25 + py, 3, delta);
    camera.lookAt(target.current);
  });
  return null;
}

export default function SugarScene(props: SugarSceneProps) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 1.25, 7.2], fov: 34 }}
      gl={{ antialias: true, alpha: true, localClippingEnabled: true }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
      }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[-3, 6, 4]} intensity={1.6} />
      <directionalLight position={[4, 2, -3]} intensity={0.5} color="#bfe3ff" />
      {/* 외부 HDR 없이 조명판으로 반사 환경을 만듦 */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={3} position={[0, 4, 3]} scale={[8, 2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 0]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={1.2} color="#cfe8ff" position={[5, 1, -2]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} />
      </Environment>
      <CameraRig reducedMotion={props.reducedMotion} />
      <Layout {...props} />
    </Canvas>
  );
}

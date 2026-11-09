"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { clamp01, easeInCubic, easeOutBounce, easeOutCubic, hash, now } from "./anim";

import { MAX_CUBES } from "@/lib/sugar";
export { MAX_CUBES };
const SIZE = 0.3;
const GAP = 0.335;
const ENTER_MS = 720;
const LEAVE_MS = 900;
const SAVED = new THREE.Color("#3fa796"); // 덜어낸 당은 민트로 바뀌며 날아감
const SUGAR = new THREE.Color("#fff8ea");

/** 각설탕 모양·결정 질감은 모든 조각이 함께 쓴다 (조각마다 만들면 모바일에서 느려진다) */
let sharedGeo: THREE.BufferGeometry | null = null;
let sharedGrain: THREE.CanvasTexture | null = null;
let sharedCrystalGeo: THREE.BufferGeometry | null = null;
let sharedCrystalMat: THREE.Material | null = null;

function cubeGeometry() {
  return (sharedGeo ??= new RoundedBoxGeometry(SIZE, SIZE, SIZE, 3, 0.035));
}

/** 설탕 알갱이처럼 보이는 잔 요철 (범프 맵) */
function grainTexture() {
  if (sharedGrain) return sharedGrain;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const img = g.createImageData(128, 128);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 150 + Math.floor(Math.random() * 105);
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return (sharedGrain = t);
}

function crystal() {
  sharedCrystalGeo ??= new THREE.BoxGeometry(0.05, 0.05, 0.05);
  sharedCrystalMat ??= new THREE.MeshStandardMaterial({ color: "#d9f2ec", emissive: "#3fa796", emissiveIntensity: 0.6 });
  return { geo: sharedCrystalGeo, mat: sharedCrystalMat };
}

interface CubeData {
  id: number;
  index: number;
  bornAt: number;
  leaveAt?: number;
}

/** 각설탕 쌓는 위치: 3×3 층, 층마다 살짝 돌리고 흔든다 */
function slot(index: number): { pos: THREE.Vector3; rot: THREE.Euler } {
  const layer = Math.floor(index / 9);
  const k = index % 9;
  const row = Math.floor(k / 3) - 1;
  const col = (k % 3) - 1;
  const turn = layer * 0.35;
  const x = col * GAP + (hash(index, 1) - 0.5) * 0.04;
  const z = row * GAP + (hash(index, 2) - 0.5) * 0.04;
  const rx = x * Math.cos(turn) - z * Math.sin(turn);
  const rz = x * Math.sin(turn) + z * Math.cos(turn);
  return {
    pos: new THREE.Vector3(rx, SIZE / 2 + layer * (SIZE + 0.012), rz),
    rot: new THREE.Euler(0, turn + (hash(index, 3) - 0.5) * 0.25, 0),
  };
}

function Cube({ data, reducedMotion }: { data: CubeData; reducedMotion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const mat = useRef<THREE.MeshStandardMaterial>(null);
  const crystals = useRef<THREE.Group>(null);
  const invalidate = useThree((st) => st.invalidate);
  const geo = useMemo(cubeGeometry, []);
  const grain = useMemo(grainTexture, []);
  const crys = useMemo(crystal, []);
  const { pos, rot } = useMemo(() => slot(data.index), [data.index]);
  const spinDir = hash(data.index, 4) > 0.5 ? 1 : -1;

  useFrame(() => {
    const g = ref.current;
    const b = body.current;
    if (!g || !b) return;
    const t = now();

    if (data.leaveAt !== undefined && t >= data.leaveAt) {
      // 날아가기: 위로 솟으며 민트색으로 바뀌고 작아짐 + 설탕 결정 흩어짐
      const p = clamp01((t - data.leaveAt) / LEAVE_MS);
      const e = easeInCubic(p);
      g.position.set(pos.x + spinDir * e * 0.9, pos.y + easeOutCubic(p) * 0.5 + e * 2.6, pos.z - e * 0.6);
      b.rotation.set(rot.x + e * 4 * spinDir, rot.y + e * 6, rot.z + e * 3);
      b.scale.setScalar(Math.max(0.001, 1 - e));
      mat.current?.color.copy(SUGAR).lerp(SAVED, clamp01(p * 2.2));
      if (crystals.current) {
        crystals.current.visible = p > 0.05;
        crystals.current.children.forEach((c, i) => {
          const a = (i / crystals.current!.children.length) * Math.PI * 2;
          const r = easeOutCubic(p) * 0.9;
          c.position.set(Math.cos(a) * r, Math.sin(a * 1.3) * r * 0.6 + p * 0.3, Math.sin(a) * r);
          c.scale.setScalar(1 - p);
        });
      }
      if (p < 1) invalidate();
      return;
    }

    if (crystals.current) crystals.current.visible = false;
    mat.current?.color.copy(SUGAR);
    b.scale.setScalar(1);

    // 떨어지기: 위에서 낙하 + 통통 튐 + 회전 정리
    const p = reducedMotion ? 1 : clamp01((t - data.bornAt) / ENTER_MS);
    if (t < data.bornAt && !reducedMotion) {
      g.visible = false;
      invalidate(); // 아직 떨어질 차례를 기다리는 중
      return;
    }
    g.visible = true;
    const drop = (1 - easeOutBounce(p)) * 3.4;
    g.position.set(pos.x, pos.y + drop, pos.z);
    const settle = 1 - easeOutCubic(p);
    b.rotation.set(rot.x + settle * 2.2 * spinDir, rot.y + settle * 3, rot.z + settle * 1.4);
    if (p < 1) invalidate();
  });

  return (
    <group ref={ref} position={[pos.x, pos.y + 3.4, pos.z]} visible={false}>
      <group ref={body} rotation={rot}>
        <mesh geometry={geo}>
          <meshStandardMaterial ref={mat} color="#fff8ea" roughness={0.7} bumpMap={grain} bumpScale={0.9} />
        </mesh>
      </group>
      <group ref={crystals} visible={false}>
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={i} geometry={crys.geo} material={crys.mat} />
        ))}
      </group>
    </group>
  );
}

interface PileProps {
  count: number;
  /** 바뀌면 전부 날려 보내고 새로 떨어뜨림(메뉴 전환) */
  resetKey: string;
  reducedMotion: boolean;
}

export function SugarPile({ count, resetKey, reducedMotion }: PileProps) {
  const target = Math.min(MAX_CUBES, Math.max(0, count));
  const [cubes, setCubes] = useState<CubeData[]>([]);
  const nextId = useRef(0);
  const lastReset = useRef<string | null>(null);

  useEffect(() => {
    const t = now();
    const isReset = lastReset.current !== null && lastReset.current !== resetKey;
    const isFirst = lastReset.current === null;
    lastReset.current = resetKey;

    setCubes((prev) => {
      if (reducedMotion) {
        return Array.from({ length: target }, (_, i) => ({ id: nextId.current++, index: i, bornAt: -Infinity }));
      }
      const active = prev.filter((c) => c.leaveAt === undefined);
      const leaving = prev.filter((c) => c.leaveAt !== undefined);

      if (isReset || isFirst) {
        // 전부 위에서부터 날려 보내고, 새 메뉴 각설탕을 떨어뜨림
        const out = [...active]
          .sort((a, b) => b.index - a.index)
          .map((c, i) => ({ ...c, leaveAt: t + i * 25 }));
        const delay = isFirst ? 350 : 600;
        const fresh = Array.from({ length: target }, (_, i) => ({
          id: nextId.current++,
          index: i,
          bornAt: t + delay + i * 55,
        }));
        return [...leaving, ...out, ...fresh];
      }

      if (target > active.length) {
        const add = Array.from({ length: target - active.length }, (_, i) => ({
          id: nextId.current++,
          index: active.length + i,
          bornAt: t + i * 60,
        }));
        return [...leaving, ...active, ...add];
      }
      if (target < active.length) {
        const sorted = [...active].sort((a, b) => a.index - b.index);
        const keep = sorted.slice(0, target);
        const out = sorted
          .slice(target)
          .reverse()
          .map((c, i) => ({ ...c, leaveAt: t + i * 70 }));
        return [...leaving, ...keep, ...out];
      }
      return prev;
    });

    if (!reducedMotion) {
      const timer = window.setTimeout(() => {
        const cut = now() - LEAVE_MS - 50;
        setCubes((prev) => prev.filter((c) => c.leaveAt === undefined || c.leaveAt > cut));
      }, LEAVE_MS + MAX_CUBES * 70 + 200);
      return () => window.clearTimeout(timer);
    }
  }, [target, resetKey, reducedMotion]);

  return (
    <group>
      {cubes.map((c) => (
        <Cube key={c.id} data={c} reducedMotion={reducedMotion} />
      ))}
    </group>
  );
}

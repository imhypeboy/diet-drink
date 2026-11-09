"use client";

import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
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
const SUGAR = new THREE.Color("#fffdf7");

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
      return;
    }

    if (crystals.current) crystals.current.visible = false;
    mat.current?.color.copy(SUGAR);
    b.scale.setScalar(1);

    // 떨어지기: 위에서 낙하 + 통통 튐 + 회전 정리
    const p = reducedMotion ? 1 : clamp01((t - data.bornAt) / ENTER_MS);
    if (t < data.bornAt && !reducedMotion) {
      g.visible = false;
      return;
    }
    g.visible = true;
    const drop = (1 - easeOutBounce(p)) * 3.4;
    g.position.set(pos.x, pos.y + drop, pos.z);
    const settle = 1 - easeOutCubic(p);
    b.rotation.set(rot.x + settle * 2.2 * spinDir, rot.y + settle * 3, rot.z + settle * 1.4);
  });

  return (
    <group ref={ref} position={[pos.x, pos.y + 3.4, pos.z]} visible={false}>
      <group ref={body} rotation={rot}>
        <RoundedBox args={[SIZE, SIZE, SIZE]} radius={0.035} smoothness={3}>
          <meshStandardMaterial ref={mat} color="#fffdf7" roughness={0.62} />
        </RoundedBox>
      </group>
      <group ref={crystals} visible={false}>
        {Array.from({ length: 7 }, (_, i) => (
          <mesh key={i}>
            <boxGeometry args={[0.05, 0.05, 0.05]} />
            <meshStandardMaterial color="#d9f2ec" emissive="#3fa796" emissiveIntensity={0.6} />
          </mesh>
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

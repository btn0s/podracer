"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { CatmullRomCurve3, Vector3, TubeGeometry } from "three";
import type { Mesh } from "three";
import { useVerletCable } from "../hooks/useVerletCable";

interface CableProps {
  startPos: Vector3;
  endPos: Vector3;
  segments?: number;
  radius?: number;
  color?: string;
  metalness?: number;
  roughness?: number;
}

export function Cable({
  startPos,
  endPos,
  segments = 10,
  radius = 0.02,
  color = "#ff6600",
  metalness = 0.8,
  roughness = 0.3,
}: CableProps) {
  const meshRef = useRef<Mesh>(null);
  const startRef = useRef<Vector3>(startPos);
  const endRef = useRef<Vector3>(endPos);

  startRef.current = startPos;
  endRef.current = endPos;

  const cablePoints = useVerletCable(startRef, endRef, { segments });

  useFrame(() => {
    if (!meshRef.current || !cablePoints.current.length) return;

    const curve = new CatmullRomCurve3(
      cablePoints.current.map((p) => p.clone())
    );

    const newGeometry = new TubeGeometry(curve, segments * 4, radius, 8, false);

    meshRef.current.geometry.dispose();
    meshRef.current.geometry = newGeometry;
  });

  const initialCurve = useMemo(() => {
    const points: Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = new Vector3().lerpVectors(startPos, endPos, t);
      point.y -= Math.sin(t * Math.PI) * 0.15;
      points.push(point);
    }
    return new CatmullRomCurve3(points);
  }, [startPos, endPos, segments]);

  return (
    <mesh ref={meshRef}>
      <tubeGeometry args={[initialCurve, segments * 4, radius, 8, false]} />
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
      />
    </mesh>
  );
}

"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import {
  CatmullRomCurve3,
  Vector3,
  TubeGeometry,
  BufferGeometry,
  Float32BufferAttribute,
} from "three";
import type { Mesh } from "three";
import { useVerletCable } from "../hooks/useVerletCable";

const TUBE_RADIAL_SEGMENTS = 8;
const TUBE_CLOSED = false;
const INITIAL_SAG_AMOUNT = 0.15;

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
  const geometryRef = useRef<BufferGeometry | null>(null);
  const curveRef = useRef<CatmullRomCurve3 | null>(null);
  const startRef = useRef<Vector3>(startPos);
  const endRef = useRef<Vector3>(endPos);

  startRef.current = startPos;
  endRef.current = endPos;

  const cablePoints = useVerletCable(startRef, endRef, { segments });
  const tubularSegments = segments * 4;

  const scratchVectors = useMemo(() => {
    return Array.from({ length: segments + 1 }, () => new Vector3());
  }, [segments]);

  const prevPointsRef = useRef<Vector3[]>([]);
  const MOVEMENT_THRESHOLD = 0.01;

  useEffect(() => {
    if (!meshRef.current) return;

    const initialPoints: Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = new Vector3().lerpVectors(startPos, endPos, t);
      point.y -= Math.sin(t * Math.PI) * INITIAL_SAG_AMOUNT;
      initialPoints.push(point);
    }

    curveRef.current = new CatmullRomCurve3(initialPoints);
    const initialGeometry = new TubeGeometry(
      curveRef.current,
      tubularSegments,
      radius,
      TUBE_RADIAL_SEGMENTS,
      TUBE_CLOSED
    );

    meshRef.current.geometry.dispose();
    meshRef.current.geometry = initialGeometry;
    geometryRef.current = initialGeometry;

    return () => {
      initialGeometry.dispose();
    };
  }, [segments, radius, tubularSegments]);

  useFrame(() => {
    if (
      !meshRef.current ||
      !cablePoints.current.length ||
      !geometryRef.current ||
      !curveRef.current
    )
      return;

    // Check if cable has moved enough to warrant geometry update
    let needsUpdate = prevPointsRef.current.length === 0;
    if (!needsUpdate) {
      for (let i = 0; i < cablePoints.current.length; i++) {
        if (
          cablePoints.current[i].distanceToSquared(prevPointsRef.current[i]) >
          MOVEMENT_THRESHOLD * MOVEMENT_THRESHOLD
        ) {
          needsUpdate = true;
          break;
        }
      }
    }

    if (!needsUpdate) return;

    // Cache current positions for next frame comparison
    if (prevPointsRef.current.length === 0) {
      prevPointsRef.current = cablePoints.current.map((p) => p.clone());
    } else {
      for (let i = 0; i < cablePoints.current.length; i++) {
        prevPointsRef.current[i].copy(cablePoints.current[i]);
      }
    }

    for (let i = 0; i < cablePoints.current.length; i++) {
      scratchVectors[i].copy(cablePoints.current[i]);
    }

    curveRef.current.points = scratchVectors;

    // TubeGeometry requires full recalculation due to Frenet-Serret frame computation
    const newGeometry = new TubeGeometry(
      curveRef.current,
      tubularSegments,
      radius,
      TUBE_RADIAL_SEGMENTS,
      TUBE_CLOSED
    );

    const oldPositions = geometryRef.current.getAttribute("position");
    const newPositions = newGeometry.getAttribute("position");

    if (oldPositions && newPositions && oldPositions.count === newPositions.count) {
      (oldPositions as Float32BufferAttribute).copyArray(
        (newPositions as Float32BufferAttribute).array
      );
      oldPositions.needsUpdate = true;

      const oldNormals = geometryRef.current.getAttribute("normal");
      const newNormals = newGeometry.getAttribute("normal");
      if (oldNormals && newNormals) {
        (oldNormals as Float32BufferAttribute).copyArray(
          (newNormals as Float32BufferAttribute).array
        );
        oldNormals.needsUpdate = true;
      }

      newGeometry.dispose();
    } else {
      geometryRef.current.dispose();
      meshRef.current.geometry = newGeometry;
      geometryRef.current = newGeometry;
    }
  });

  const initialGeometry = useMemo(() => {
    const points: Vector3[] = [];
    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const point = new Vector3().lerpVectors(startPos, endPos, t);
      point.y -= Math.sin(t * Math.PI) * INITIAL_SAG_AMOUNT;
      points.push(point);
    }
    const curve = new CatmullRomCurve3(points);
    return new TubeGeometry(
      curve,
      tubularSegments,
      radius,
      TUBE_RADIAL_SEGMENTS,
      TUBE_CLOSED
    );
  }, []);

  useEffect(() => {
    return () => {
      initialGeometry.dispose();
    };
  }, [initialGeometry]);

  return (
    <mesh ref={meshRef} geometry={initialGeometry}>
      <meshStandardMaterial
        color={color}
        metalness={metalness}
        roughness={roughness}
      />
    </mesh>
  );
}

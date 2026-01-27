"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSpeedStore } from "../stores/speedStore";

const DUST_COUNT = 2000;
const DUST_LIFETIME = 8.0;
const EMIT_RATE_MIN = 0.012;
const EMIT_RATE_MAX = 0.002;
const HIDDEN_Y = -1000;

interface DustData {
  positions: Float32Array;
  velocities: Float32Array;
  lifetimes: Float32Array;
  sizes: Float32Array;
  colors: Float32Array;
  maxLifetimes: Float32Array;
}

interface DustParticlesProps {
  podracerRef: React.RefObject<THREE.Object3D | null>;
}

export function DustParticles({ podracerRef }: DustParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const lastEmitTime = useRef(0);
  const speedRatio = useSpeedStore((state) => state.speedRatio);

  const dustData = useMemo<DustData>(() => {
    const positions = new Float32Array(DUST_COUNT * 3);
    const velocities = new Float32Array(DUST_COUNT * 3);
    const lifetimes = new Float32Array(DUST_COUNT);
    const maxLifetimes = new Float32Array(DUST_COUNT);
    const sizes = new Float32Array(DUST_COUNT);
    const colors = new Float32Array(DUST_COUNT * 3);

    for (let i = 0; i < DUST_COUNT; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = HIDDEN_Y;
      positions[i * 3 + 2] = 0;
      lifetimes[i] = 0;
      maxLifetimes[i] = DUST_LIFETIME;
      sizes[i] = 0;
    }

    return { positions, velocities, lifetimes, sizes, colors, maxLifetimes };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(dustData.positions, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(dustData.sizes, 1));
    geo.setAttribute("color", new THREE.BufferAttribute(dustData.colors, 3));
    return geo;
  }, [dustData]);

  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 4,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      depthWrite: false,
    });
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current || !podracerRef.current) return;

    const { positions, velocities, lifetimes, sizes, colors, maxLifetimes } = dustData;
    const time = state.clock.elapsedTime;

    const podWorldPos = podracerRef.current.position.clone();
    
    const podRotY = podracerRef.current.rotation.y;
    const backwardX = Math.sin(podRotY);
    const backwardZ = Math.cos(podRotY);

    const emitRate = EMIT_RATE_MIN + (EMIT_RATE_MAX - EMIT_RATE_MIN) * speedRatio;
    const shouldEmit = speedRatio > 0.02 && time - lastEmitTime.current > emitRate;

    if (shouldEmit) {
      const toEmit = Math.ceil(speedRatio * 12) + 2;
      let emitted = 0;

      for (let i = 0; i < DUST_COUNT && emitted < toEmit; i++) {
        if (lifetimes[i] <= 0) {
          const behindDist = 2 + Math.random() * 4;
          const lateralSpread = (Math.random() - 0.5) * 6;
          
          const rightX = -backwardZ;
          const rightZ = backwardX;
          
          positions[i * 3] = podWorldPos.x + backwardX * behindDist + rightX * lateralSpread;
          positions[i * 3 + 1] = 0.1 + Math.random() * 0.5;
          positions[i * 3 + 2] = podWorldPos.z + backwardZ * behindDist + rightZ * lateralSpread;

          const kickStrength = 2 + speedRatio * 4;
          velocities[i * 3] = backwardX * kickStrength + (Math.random() - 0.5) * 3;
          velocities[i * 3 + 1] = 1 + Math.random() * 3;
          velocities[i * 3 + 2] = backwardZ * kickStrength + (Math.random() - 0.5) * 3;

          const particleLifetime = DUST_LIFETIME * (0.6 + Math.random() * 0.4);
          lifetimes[i] = particleLifetime;
          maxLifetimes[i] = particleLifetime;
          sizes[i] = 3 + Math.random() * 4;

          const brightness = 0.55 + Math.random() * 0.25;
          colors[i * 3] = brightness * 0.92;
          colors[i * 3 + 1] = brightness * 0.80;
          colors[i * 3 + 2] = brightness * 0.55;

          emitted++;
        }
      }
      if (emitted > 0) lastEmitTime.current = time;
    }

    for (let i = 0; i < DUST_COUNT; i++) {
      if (lifetimes[i] > 0) {
        lifetimes[i] -= delta;

        velocities[i * 3] *= 0.985;
        velocities[i * 3 + 1] *= 0.97;
        velocities[i * 3 + 2] *= 0.985;

        if (velocities[i * 3 + 1] > -0.2) {
          velocities[i * 3 + 1] -= delta * 0.1;
        }

        positions[i * 3] += velocities[i * 3] * delta;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * delta;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * delta;

        if (positions[i * 3 + 1] < 0.1) {
          positions[i * 3 + 1] = 0.1;
          velocities[i * 3 + 1] = Math.abs(velocities[i * 3 + 1]) * 0.2;
        }

        const lifeRatio = lifetimes[i] / maxLifetimes[i];
        const growPhase = Math.min(1, (1 - lifeRatio) * 4);
        const shrinkPhase = Math.pow(lifeRatio, 0.25);
        const baseSize = 3 + Math.random() * 2;
        sizes[i] = baseSize * growPhase * shrinkPhase * (0.8 + speedRatio * 0.5);

        const fade = Math.pow(lifeRatio, 0.35);
        const b = 0.55 + Math.random() * 0.15;
        colors[i * 3] = b * 0.92 * fade;
        colors[i * 3 + 1] = b * 0.80 * fade;
        colors[i * 3 + 2] = b * 0.55 * fade;

        if (lifetimes[i] <= 0) {
          positions[i * 3 + 1] = HIDDEN_Y;
          sizes[i] = 0;
        }
      }
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.size.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSpeedStore } from "../stores/speedStore";
import { useEngineStore } from "../stores/engineStore";

const TUNING = {
  particleCount: 2000,
  lifetime: 12.0,
  emitRateSlow: 0.015,
  emitRateFast: 0.003,
  emitCountBase: 2,
  emitCountScale: 10,
  speedThreshold: 0.02,

  engineWidth: 1.5,
  engineWidthJitter: 0.5,
  spawnBehindMin: 4,
  spawnBehindRange: 3,
  spawnBehindSpeedScale: 8,
  spawnBehindBoostScale: 6,
  spawnLateralJitter: 1.5,
  spawnHeight: 0.1,
  spawnHeightRange: 0.5,

  kickBackward: 2,
  kickBackwardSpeed: 4,
  kickBackwardBoost: 3,
  kickOutward: 1,
  kickOutwardRange: 2,
  kickUp: 1,
  kickUpRange: 3,
  kickRandom: 2,

  dragXZ: 0.985,
  dragY: 0.97,
  gravity: 0.1,
  terminalY: -0.2,
  groundHeight: 0.1,
  groundBounce: 0.2,

  sizeStart: 2,
  sizePeak: 6,
  sizeEnd: 3,
  peakLifeRatio: 0.15,

  colorBrightnessMin: 0.55,
  colorBrightnessRange: 0.25,
  colorR: 0.92,
  colorG: 0.80,
  colorB: 0.55,
  fadeExponent: 0.2,
};

interface DustParticlesProps {
  podracerRef: React.RefObject<THREE.Object3D | null>;
}

export function DustParticles({ podracerRef }: DustParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const lastEmitTime = useRef(0);
  const nextParticle = useRef(0);
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const isBoosting = useEngineStore((state) => state.isBoosting);

  const data = useMemo(() => {
    const count = TUNING.particleCount;
    return {
      positions: new Float32Array(count * 3),
      velocities: new Float32Array(count * 3),
      lifetimes: new Float32Array(count),
      maxLifetimes: new Float32Array(count),
      baseSizes: new Float32Array(count),
      sizes: new Float32Array(count),
      colors: new Float32Array(count * 3),
      alphas: new Float32Array(count),
    };
  }, []);

  useMemo(() => {
    for (let i = 0; i < TUNING.particleCount; i++) {
      data.positions[i * 3 + 1] = -1000;
      data.lifetimes[i] = 0;
      data.sizes[i] = 0;
    }
  }, [data]);

  const podPosRef = useRef(new THREE.Vector3());

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(data.colors, 3));
    return geo;
  }, [data]);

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

    const { positions, velocities, lifetimes, maxLifetimes, baseSizes, colors, alphas } = data;
    const time = state.clock.elapsedTime;
    const T = TUNING;

    const podPos = podracerRef.current.position;
    const podRotY = podracerRef.current.rotation.y;
    const backX = Math.sin(podRotY);
    const backZ = Math.cos(podRotY);
    const rightX = -backZ;
    const rightZ = backX;

    const boostMult = isBoosting ? 1.5 : 1;
    const emitRate = (T.emitRateSlow + (T.emitRateFast - T.emitRateSlow) * speedRatio) / boostMult;

    if (speedRatio > T.speedThreshold && time - lastEmitTime.current > emitRate) {
      const toEmit = Math.ceil((T.emitCountBase + speedRatio * T.emitCountScale) * boostMult);

      for (let e = 0; e < toEmit; e++) {
        const i = nextParticle.current;
        nextParticle.current = (nextParticle.current + 1) % T.particleCount;

        const side = Math.random() < 0.5 ? -1 : 1;
        const engineOff = T.engineWidth + Math.random() * T.engineWidthJitter;
        const boostBehind = isBoosting ? T.spawnBehindBoostScale : 0;
        const behind = T.spawnBehindMin + Math.random() * T.spawnBehindRange + speedRatio * T.spawnBehindSpeedScale + boostBehind;
        const lateral = (Math.random() - 0.5) * T.spawnLateralJitter;

        positions[i * 3] = podPos.x + backX * behind + rightX * (side * engineOff + lateral);
        positions[i * 3 + 1] = T.spawnHeight + Math.random() * T.spawnHeightRange;
        positions[i * 3 + 2] = podPos.z + backZ * behind + rightZ * (side * engineOff + lateral);

        const boostKick = isBoosting ? T.kickBackwardBoost : 0;
        const kickBack = T.kickBackward + speedRatio * T.kickBackwardSpeed + boostKick;
        const kickOut = side * (T.kickOutward + Math.random() * T.kickOutwardRange);
        velocities[i * 3] = backX * kickBack + rightX * kickOut + (Math.random() - 0.5) * T.kickRandom;
        velocities[i * 3 + 1] = T.kickUp + Math.random() * T.kickUpRange;
        velocities[i * 3 + 2] = backZ * kickBack + rightZ * kickOut + (Math.random() - 0.5) * T.kickRandom;

        const life = T.lifetime * (0.6 + Math.random() * 0.4);
        lifetimes[i] = life;
        maxLifetimes[i] = life;

        baseSizes[i] = T.sizeStart;
        alphas[i] = 1.0;

        const brightness = T.colorBrightnessMin + Math.random() * T.colorBrightnessRange;
        colors[i * 3] = brightness * T.colorR;
        colors[i * 3 + 1] = brightness * T.colorG;
        colors[i * 3 + 2] = brightness * T.colorB;
      }

      lastEmitTime.current = time;
    }

    for (let i = 0; i < T.particleCount; i++) {
      if (lifetimes[i] <= 0) continue;

      lifetimes[i] -= delta;

      velocities[i * 3] *= T.dragXZ;
      velocities[i * 3 + 1] *= T.dragY;
      velocities[i * 3 + 2] *= T.dragXZ;

      if (velocities[i * 3 + 1] > T.terminalY) {
        velocities[i * 3 + 1] -= T.gravity * delta;
      }

      positions[i * 3] += velocities[i * 3] * delta;
      positions[i * 3 + 1] += velocities[i * 3 + 1] * delta;
      positions[i * 3 + 2] += velocities[i * 3 + 2] * delta;

      if (positions[i * 3 + 1] < T.groundHeight) {
        positions[i * 3 + 1] = T.groundHeight;
        velocities[i * 3 + 1] = Math.abs(velocities[i * 3 + 1]) * T.groundBounce;
      }

      const lifeRatio = lifetimes[i] / maxLifetimes[i];
      const age = 1 - lifeRatio;

      let size: number;
      if (age < T.peakLifeRatio) {
        const t = age / T.peakLifeRatio;
        size = T.sizeStart + t * (T.sizePeak - T.sizeStart);
      } else {
        const t = (age - T.peakLifeRatio) / (1 - T.peakLifeRatio);
        size = T.sizePeak * (1 - t * 0.8);
      }

      const randomThin = 0.7 + Math.random() * 0.3;
      const ageThin = age > 0.5 ? 1 - (age - 0.5) * 1.5 : 1;
      baseSizes[i] = size * randomThin * Math.max(0.1, ageThin);

      const lifeFade = Math.pow(lifeRatio, T.fadeExponent);
      const lateFade = age > 0.6 ? 1 - (age - 0.6) * 2 : 1;
      const totalFade = lifeFade * Math.max(0, lateFade) * (0.85 + Math.random() * 0.15);

      const b = T.colorBrightnessMin + Math.random() * 0.1;
      colors[i * 3] = b * T.colorR * totalFade;
      colors[i * 3 + 1] = b * T.colorG * totalFade;
      colors[i * 3 + 2] = b * T.colorB * totalFade;

      if (lifetimes[i] <= 0) {
        positions[i * 3 + 1] = -1000;
        baseSizes[i] = 0;
      }
    }

    podPosRef.current.copy(podPos);
    material.size = 4 * (0.8 + speedRatio * 0.4);

    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

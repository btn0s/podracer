"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { useShallow } from "zustand/react/shallow";
import * as THREE from "three";
import { useSpeedStore } from "../stores/speedStore";
import { useEngineStore, HEAT_TUNING } from "../stores/engineStore";

const TUNING = {
  particleCount: 400,
  lifetime: 1.0,
  emitRate: 0.004,
  emitCountPerEngine: 2,

  engineWidth: 1.5,
  engineHeight: 0,
  engineBack: 2.2,
  spawnJitter: 0.2,

  kickBackward: 25,
  kickBackwardSpeed: 35,
  kickSpread: 2.5,
  kickUp: 0.8,

  drag: 0.96,

  sizeBase: 1.5,
  sizeSpeed: 1.0,

  colorHueBase: 0.08,
  colorHueHeatShift: 0.06,
  colorLightness: 0.7,
  colorLightnessHeat: 0.2,
};

interface ExhaustParticlesProps {
  podracerRef: React.RefObject<THREE.Object3D | null>;
  engineGroupRef: React.RefObject<THREE.Object3D | null>;
}

export function ExhaustParticles({ podracerRef, engineGroupRef }: ExhaustParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const lastEmitTime = useRef(0);
  const nextParticle = useRef(0);
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const { heat, isBoosting, playerState } = useEngineStore(
    useShallow((state) => ({
      heat: state.heat,
      isBoosting: state.isBoosting,
      playerState: state.playerState,
    }))
  );
  const isDying = playerState === "dying";

  const data = useMemo(() => {
    const count = TUNING.particleCount;
    return {
      positions: new Float32Array(count * 3),
      velocities: new Float32Array(count * 3),
      lifetimes: new Float32Array(count),
      maxLifetimes: new Float32Array(count),
      sizes: new Float32Array(count),
      colors: new Float32Array(count * 3),
    };
  }, []);

  useMemo(() => {
    for (let i = 0; i < TUNING.particleCount; i++) {
      data.positions[i * 3 + 1] = -1000;
      data.lifetimes[i] = 0;
      data.sizes[i] = 0;
    }
  }, [data]);

  const scratchColor = useMemo(() => new THREE.Color(), []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(data.positions, 3));
    geo.setAttribute("size", new THREE.BufferAttribute(data.sizes, 1));
    geo.setAttribute("color", new THREE.BufferAttribute(data.colors, 3));
    return geo;
  }, [data]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
          alpha *= alpha;
          
          vec3 glowColor = vColor * 1.5 + vec3(0.4, 0.15, 0.0);
          gl_FragColor = vec4(glowColor, alpha * 1.2);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (!pointsRef.current || !podracerRef.current || !engineGroupRef.current) return;

    const { positions, velocities, lifetimes, maxLifetimes, sizes, colors } = data;
    const time = state.clock.elapsedTime;
    const T = TUNING;

    const pod = podracerRef.current;
    const podPos = pod.position;
    const podRotY = pod.rotation.y;
    const engineRoll = engineGroupRef.current.rotation.z;

    const backX = Math.sin(podRotY);
    const backZ = Math.cos(podRotY);
    const rightX = -backZ;
    const rightZ = backX;

    const heatRatio = heat / HEAT_TUNING.maxHeat;
    const cosRoll = Math.cos(engineRoll);
    const sinRoll = Math.sin(engineRoll);

    const shouldEmit = isBoosting && !isDying && time - lastEmitTime.current > T.emitRate;

    if (shouldEmit) {
      const engineSides: Array<{ side: -1 | 1 }> = [
        { side: -1 },
        { side: 1 },
      ];

      for (const engine of engineSides) {
        for (let e = 0; e < T.emitCountPerEngine; e++) {
          const i = nextParticle.current;
          nextParticle.current = (nextParticle.current + 1) % T.particleCount;

          const jitterX = (Math.random() - 0.5) * T.spawnJitter;
          const jitterY = (Math.random() - 0.5) * T.spawnJitter;

          const localX = engine.side * T.engineWidth;
          const localY = T.engineHeight;
          const rolledX = localX * cosRoll - localY * sinRoll;
          const rolledY = localX * sinRoll + localY * cosRoll;

          positions[i * 3] = podPos.x + backX * T.engineBack + rightX * rolledX + jitterX;
          positions[i * 3 + 1] = podPos.y + rolledY + jitterY;
          positions[i * 3 + 2] = podPos.z + backZ * T.engineBack + rightZ * rolledX;

          const kickBack = T.kickBackward + speedRatio * T.kickBackwardSpeed;
          const spreadX = (Math.random() - 0.5) * T.kickSpread;
          const spreadZ = (Math.random() - 0.5) * T.kickSpread;

          velocities[i * 3] = backX * kickBack + spreadX;
          velocities[i * 3 + 1] = T.kickUp + (Math.random() - 0.5) * 0.5;
          velocities[i * 3 + 2] = backZ * kickBack + spreadZ;

          const life = T.lifetime * (0.7 + Math.random() * 0.3);
          lifetimes[i] = life;
          maxLifetimes[i] = life;

          sizes[i] = T.sizeBase + T.sizeSpeed * speedRatio;

           const hue = Math.max(0, T.colorHueBase - heatRatio * T.colorHueHeatShift + Math.random() * 0.02);
           scratchColor.setHSL(hue, 1, T.colorLightness + heatRatio * T.colorLightnessHeat);
           colors[i * 3] = scratchColor.r;
           colors[i * 3 + 1] = scratchColor.g;
           colors[i * 3 + 2] = scratchColor.b;
        }
      }

      lastEmitTime.current = time;
    }

    const baseHue = T.colorHueBase - heatRatio * T.colorHueHeatShift;
    const baseLightness = T.colorLightness + heatRatio * T.colorLightnessHeat;
    const baseSize = T.sizeBase + T.sizeSpeed * speedRatio;
    
    for (let i = 0; i < T.particleCount; i++) {
      const life = lifetimes[i];
      if (life <= 0) continue;

      const i3 = i * 3;
      lifetimes[i] = life - delta;

      velocities[i3] *= T.drag;
      velocities[i3 + 1] *= T.drag;
      velocities[i3 + 2] *= T.drag;

      positions[i3] += velocities[i3] * delta;
      positions[i3 + 1] += velocities[i3 + 1] * delta;
      positions[i3 + 2] += velocities[i3 + 2] * delta;

      const lifeRatio = lifetimes[i] / maxLifetimes[i];

      sizes[i] = baseSize * lifeRatio;

      scratchColor.setHSL(Math.max(0, baseHue * lifeRatio), 1, baseLightness * lifeRatio);
      colors[i3] = scratchColor.r;
      colors[i3 + 1] = scratchColor.g;
      colors[i3 + 2] = scratchColor.b;

      if (lifetimes[i] <= 0) {
        positions[i3 + 1] = -1000;
        sizes[i] = 0;
      }
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.size.needsUpdate = true;
    geometry.attributes.color.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}

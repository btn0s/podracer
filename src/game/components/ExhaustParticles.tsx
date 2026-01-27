"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSpeedStore } from "../stores/speedStore";

const PARTICLE_COUNT = 200;
const PARTICLE_LIFETIME = 1.2;
const EMIT_RATE_MIN = 0.03;
const EMIT_RATE_MAX = 0.008;
const HIDDEN_Y = -1000;
const ENGINE_EXHAUST_Z_OFFSET = -2.2;
const BASE_PARTICLE_SIZE = 0.5;
const MAX_PARTICLE_SIZE = 0.8;

interface ParticleData {
  positions: Float32Array;
  velocities: Float32Array;
  lifetimes: Float32Array;
  sizes: Float32Array;
  colors: Float32Array;
}

interface EngineExhaustProps {
  engineOffset: [number, number, number];
}

function EngineExhaust({ engineOffset }: EngineExhaustProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const lastEmitTime = useRef(0);
  const speedRatio = useSpeedStore((state) => state.speedRatio);

  const particleData = useMemo<ParticleData>(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const lifetimes = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = HIDDEN_Y;
      positions[i * 3 + 2] = 0;
      lifetimes[i] = 0;
      sizes[i] = 0;
    }

    return { positions, velocities, lifetimes, sizes, colors };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.BufferAttribute(particleData.positions, 3)
    );
    geo.setAttribute("size", new THREE.BufferAttribute(particleData.sizes, 1));
    geo.setAttribute(
      "color",
      new THREE.BufferAttribute(particleData.colors, 3)
    );
    return geo;
  }, [particleData]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vAlpha;
        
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
          
          vec3 glowColor = vColor + vec3(0.3, 0.1, 0.0);
          gl_FragColor = vec4(glowColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;

    const { positions, velocities, lifetimes, sizes, colors } = particleData;
    const time = state.clock.elapsedTime;

    const emitRate =
      EMIT_RATE_MIN + (EMIT_RATE_MAX - EMIT_RATE_MIN) * speedRatio;
    const shouldEmit =
      speedRatio > 0.05 && time - lastEmitTime.current > emitRate;

    if (shouldEmit) {
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        if (lifetimes[i] <= 0) {
          positions[i * 3] = engineOffset[0] + (Math.random() - 0.5) * 0.3;
          positions[i * 3 + 1] = engineOffset[1] + (Math.random() - 0.5) * 0.2;
          positions[i * 3 + 2] = engineOffset[2] + ENGINE_EXHAUST_Z_OFFSET;

          const spreadX = (Math.random() - 0.5) * 2;
          const spreadY = (Math.random() - 0.5) * 1;
          velocities[i * 3] = spreadX;
          velocities[i * 3 + 1] = spreadY + 0.5;
          velocities[i * 3 + 2] = -12 - speedRatio * 20;

          lifetimes[i] = PARTICLE_LIFETIME;
          sizes[i] = BASE_PARTICLE_SIZE + Math.random() * 0.3;

          const hue = 0.08 + Math.random() * 0.05;
          const color = new THREE.Color().setHSL(hue, 1, 0.6);
          colors[i * 3] = color.r;
          colors[i * 3 + 1] = color.g;
          colors[i * 3 + 2] = color.b;

          lastEmitTime.current = time;
          break;
        }
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      if (lifetimes[i] > 0) {
        lifetimes[i] -= delta;

        positions[i * 3] += velocities[i * 3] * delta;
        positions[i * 3 + 1] += velocities[i * 3 + 1] * delta;
        positions[i * 3 + 2] += velocities[i * 3 + 2] * delta;

        const lifeRatio = lifetimes[i] / PARTICLE_LIFETIME;
        sizes[i] = (BASE_PARTICLE_SIZE + Math.random() * 0.2) * lifeRatio * (0.6 + speedRatio * 0.8);

        const fadeHue = 0.08 * lifeRatio + 0.02 * (1 - lifeRatio);
        const color = new THREE.Color().setHSL(fadeHue, 1, 0.5 * lifeRatio);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;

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

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

export function ExhaustParticles() {
  return (
    <group>
      <EngineExhaust engineOffset={[-1.5, 0, 0]} />
      <EngineExhaust engineOffset={[1.5, 0, 0]} />
    </group>
  );
}

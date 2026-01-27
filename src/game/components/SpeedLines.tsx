"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useSpeedStore } from "../stores/speedStore";

const LINE_COUNT = 40;
const SPEED_THRESHOLD = 0.7;
const LINE_LENGTH_MIN = 0.1;
const LINE_LENGTH_MAX = 0.4;

interface LineData {
  positions: Float32Array;
  angles: Float32Array;
  radii: Float32Array;
  speeds: Float32Array;
}

export function SpeedLines() {
  const meshRef = useRef<THREE.Mesh>(null);
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const { viewport } = useThree();

  const lineData = useMemo<LineData>(() => {
    const positions = new Float32Array(LINE_COUNT);
    const angles = new Float32Array(LINE_COUNT);
    const radii = new Float32Array(LINE_COUNT);
    const speeds = new Float32Array(LINE_COUNT);

    for (let i = 0; i < LINE_COUNT; i++) {
      angles[i] = Math.random() * Math.PI * 2;
      radii[i] = 0.3 + Math.random() * 0.5;
      positions[i] = Math.random();
      speeds[i] = 0.5 + Math.random() * 1.5;
    }

    return { positions, angles, radii, speeds };
  }, []);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertices: number[] = [];
    const uvs: number[] = [];

    for (let i = 0; i < LINE_COUNT; i++) {
      vertices.push(0, 0, 0, 0, 0, 0);
      uvs.push(0, i, 1, i);
    }

    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(vertices, 3)
    );
    geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));

    return geo;
  }, []);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0 },
        uColor: { value: new THREE.Color(0xffffff) },
      },
      vertexShader: `
        varying vec2 vUv;
        
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        uniform vec3 uColor;
        varying vec2 vUv;
        
        void main() {
          float alpha = uOpacity * (1.0 - vUv.x);
          alpha *= smoothstep(0.0, 0.1, vUv.x);
          gl_FragColor = vec4(uColor, alpha * 0.6);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });
  }, []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;

    const { positions: linePositions, angles, radii, speeds } = lineData;
    const positionAttr = geometry.attributes.position;
    const posArray = positionAttr.array as Float32Array;

    const effectStrength = Math.max(0, (speedRatio - SPEED_THRESHOLD) / (1 - SPEED_THRESHOLD));
    material.uniforms.uOpacity.value = effectStrength;

    if (effectStrength <= 0) return;

    const aspect = viewport.width / viewport.height;

    for (let i = 0; i < LINE_COUNT; i++) {
      linePositions[i] += speeds[i] * delta * (0.5 + effectStrength);

      if (linePositions[i] > 1) {
        linePositions[i] = 0;
        angles[i] = Math.random() * Math.PI * 2;
        radii[i] = 0.3 + Math.random() * 0.5;
        speeds[i] = 0.5 + Math.random() * 1.5;
      }

      const angle = angles[i];
      const baseRadius = radii[i];
      const progress = linePositions[i];

      const innerRadius = baseRadius * (0.5 + progress * 0.5);
      const lineLength = LINE_LENGTH_MIN + (LINE_LENGTH_MAX - LINE_LENGTH_MIN) * effectStrength;
      const outerRadius = innerRadius + lineLength * progress;

      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      const idx = i * 6;
      posArray[idx] = cosA * innerRadius;
      posArray[idx + 1] = sinA * innerRadius * aspect;
      posArray[idx + 2] = 0;

      posArray[idx + 3] = cosA * outerRadius;
      posArray[idx + 4] = sinA * outerRadius * aspect;
      posArray[idx + 5] = 0;
    }

    positionAttr.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} geometry={geometry} material={material} frustumCulled={false}>
      <primitive object={geometry} attach="geometry" />
    </mesh>
  );
}

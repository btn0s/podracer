"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSpeedStore } from "../stores/speedStore";

const LINE_COUNT = 100;
const SPEED_THRESHOLD = 0.25;

interface LineState {
  angle: number;
  progress: number;
  speed: number;
  length: number;
}

export function SpeedLines() {
  const meshRef = useRef<THREE.Mesh>(null);
  const speedRatio = useSpeedStore((state) => state.speedRatio);

  const lines = useRef<LineState[]>(
    Array.from({ length: LINE_COUNT }, () => ({
      angle: Math.random() * Math.PI * 2,
      progress: Math.random(),
      speed: 0.8 + Math.random() * 1.2,
      length: 0.1 + Math.random() * 0.2,
    }))
  );

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(LINE_COUNT * 6);
    const alphas = new Float32Array(LINE_COUNT * 2);
    
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("alpha", new THREE.BufferAttribute(alphas, 1));
    
    return geo;
  }, []);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uOpacity: { value: 0 },
      },
      vertexShader: `
        attribute float alpha;
        varying float vAlpha;
        
        void main() {
          vAlpha = alpha;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uOpacity;
        varying float vAlpha;
        
        void main() {
          gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha * uOpacity);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false,
      depthWrite: false,
    });
  }, []);

  useFrame((_, delta) => {
    const effectStrength = Math.max(0, (speedRatio - SPEED_THRESHOLD) / (1 - SPEED_THRESHOLD));
    material.uniforms.uOpacity.value = effectStrength * 0.8;

    if (effectStrength <= 0) return;

    const positions = geometry.attributes.position.array as Float32Array;
    const alphas = geometry.attributes.alpha.array as Float32Array;

    for (let i = 0; i < LINE_COUNT; i++) {
      const line = lines.current[i];
      
      line.progress += line.speed * delta * (0.5 + effectStrength);

      if (line.progress > 1) {
        line.progress = 0;
        line.angle = Math.random() * Math.PI * 2;
        line.speed = 0.8 + Math.random() * 1.2;
        line.length = 0.1 + Math.random() * 0.25 * effectStrength;
      }

      const innerRadius = 0.4 + line.progress * 0.5;
      const outerRadius = innerRadius + line.length * (1.0 + effectStrength * 2);

      const cos = Math.cos(line.angle);
      const sin = Math.sin(line.angle);

      const idx = i * 6;
      positions[idx] = cos * innerRadius;
      positions[idx + 1] = sin * innerRadius;
      positions[idx + 2] = 0;
      positions[idx + 3] = cos * outerRadius;
      positions[idx + 4] = sin * outerRadius;
      positions[idx + 5] = 0;

      const alphaIdx = i * 2;
      const fadeIn = Math.min(line.progress * 5, 1);
      const fadeOut = 1 - line.progress;
      alphas[alphaIdx] = fadeIn * fadeOut * 0.5;
      alphas[alphaIdx + 1] = fadeIn * fadeOut * 1.0;
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.alpha.needsUpdate = true;
  });

  return (
    <lineSegments ref={meshRef} geometry={geometry} material={material} frustumCulled={false} />
  );
}

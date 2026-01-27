"use client";

import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useSpeedStore } from "../stores/speedStore";

const LINE_COUNT = 25;
const SPEED_THRESHOLD = 0.25;

const TUNING = {
  baseSpeed: 0.3,
  speedMultiplier: 2.5,
  lineSpeedMin: 1.2,
  lineSpeedRange: 1.5,
  lineLengthMin: 0.15,
  lineLengthRange: 0.35,
  innerRadiusStart: 0.3,
  innerRadiusGrowth: 0.6,
  outerRadiusBase: 1.5,
  outerRadiusSpeedBonus: 3,
  fadeInRate: 4,
  fadeOutPower: 0.5,
  alphaInner: 0.7,
  alphaOuter: 1.0,
  globalOpacity: 0.8,
};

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

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    const effectStrength = Math.max(0, (speedRatio - SPEED_THRESHOLD) / (1 - SPEED_THRESHOLD));
    material.uniforms.uOpacity.value = effectStrength * TUNING.globalOpacity;

    if (effectStrength <= 0) return;

    const positions = geometry.attributes.position.array as Float32Array;
    const alphas = geometry.attributes.alpha.array as Float32Array;

    for (let i = 0; i < LINE_COUNT; i++) {
      const line = lines.current[i];
      
      line.progress += line.speed * delta * (TUNING.baseSpeed + effectStrength * TUNING.speedMultiplier);

      if (line.progress > 1) {
        line.progress = 0;
        line.angle = Math.random() * Math.PI * 2;
        line.speed = TUNING.lineSpeedMin + Math.random() * TUNING.lineSpeedRange;
        line.length = TUNING.lineLengthMin + Math.random() * TUNING.lineLengthRange;
      }

      const innerRadius = TUNING.innerRadiusStart + line.progress * TUNING.innerRadiusGrowth;
      const outerRadius = innerRadius + line.length * (TUNING.outerRadiusBase + effectStrength * TUNING.outerRadiusSpeedBonus);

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
      const fadeIn = Math.min(line.progress * TUNING.fadeInRate, 1);
      const fadeOut = 1 - Math.pow(line.progress, TUNING.fadeOutPower);
      alphas[alphaIdx] = fadeIn * fadeOut * TUNING.alphaInner;
      alphas[alphaIdx + 1] = fadeIn * fadeOut * TUNING.alphaOuter;
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.attributes.alpha.needsUpdate = true;
  });

  return (
    <lineSegments ref={meshRef} geometry={geometry} material={material} frustumCulled={false} />
  );
}

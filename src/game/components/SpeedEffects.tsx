"use client";

import { forwardRef, useMemo, useRef } from "react";
import {
  EffectComposer,
  ChromaticAberration,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction, Effect } from "postprocessing";
import { Uniform, Vector2 } from "three";
import { useFrame } from "@react-three/fiber";
import { useShallow } from "zustand/react/shallow";
import { useSpeedStore } from "../stores/speedStore";
import { useEngineStore, HEAT_TUNING } from "../stores/engineStore";

const radialBlurFragmentShader = `
uniform float intensity;
uniform vec2 center;

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  if (intensity < 0.001) {
    outputColor = inputColor;
    return;
  }
  
  vec2 dir = uv - center;
  float dist = length(dir);
  
  vec4 color = vec4(0.0);
  float total = 0.0;
  
  const int samples = 5;
  for (int i = 0; i < samples; i++) {
    float t = float(i) / float(samples - 1);
    float weight = 1.0 - t * 0.5;
    
    float offset = t * intensity * dist * 0.15;
    vec2 sampleUV = uv - dir * offset;
    
    sampleUV = clamp(sampleUV, vec2(0.0), vec2(1.0));
    
    color += texture2D(inputBuffer, sampleUV) * weight;
    total += weight;
  }
  
  outputColor = color / total;
}
`;

class RadialBlurEffectImpl extends Effect {
  constructor({ intensity = 0.0, center = new Vector2(0.5, 0.5) } = {}) {
    super("RadialBlurEffect", radialBlurFragmentShader, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, Uniform<unknown>>([
        ["intensity", new Uniform(intensity)],
        ["center", new Uniform(center)],
      ]),
    });
  }
}

interface RadialBlurProps {
  intensity?: number;
  center?: Vector2;
}

const RadialBlur = forwardRef<Effect, RadialBlurProps>(
  ({ intensity = 0, center }, ref) => {
    const effect = useMemo(
      () => new RadialBlurEffectImpl({ intensity, center }),
      []
    );

    useFrame(() => {
      effect.uniforms.get("intensity")!.value = intensity;
    });

    return <primitive ref={ref} object={effect} dispose={null} />;
  }
);

RadialBlur.displayName = "RadialBlur";

export function SpeedEffects() {
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const { heat, isBoosting, playerState } = useEngineStore(
    useShallow((state) => ({
      heat: state.heat,
      isBoosting: state.isBoosting,
      playerState: state.playerState,
    }))
  );
  const isDying = playerState === "dying";
  const smoothedSpeedRef = useRef(0);
  const smoothedBoostRef = useRef(0);
  const chromaticOffsetRef = useRef(new Vector2(0, 0));

  useFrame((_, delta) => {
    const smoothing = 1 - Math.exp(-3 * delta);
    smoothedSpeedRef.current +=
      (speedRatio - smoothedSpeedRef.current) * smoothing;
    
    const targetBoost = isBoosting ? 1 : 0;
    smoothedBoostRef.current +=
      (targetBoost - smoothedBoostRef.current) * smoothing;

    const heatRatio = heat / HEAT_TUNING.maxHeat;
    const chromaticOffset = smoothedSpeedRef.current * 0.008 + smoothedBoostRef.current * 0.006 + heatRatio * 0.004;
    chromaticOffsetRef.current.set(chromaticOffset, chromaticOffset);
  });

  const boostIntensity = smoothedBoostRef.current;
  const blowoutFlash = isDying ? 0.3 : 0;

  const radialBlurIntensity = smoothedSpeedRef.current * 1.2 + boostIntensity * 0.8;
  const vignetteDarkness = 0.3 + smoothedSpeedRef.current * 0.5 + boostIntensity * 0.2 + blowoutFlash;
  const vignetteOffset = 0.2 + smoothedSpeedRef.current * 0.3 + boostIntensity * 0.15;

  return (
    <EffectComposer>
      <RadialBlur intensity={radialBlurIntensity} />

      <ChromaticAberration
        blendFunction={BlendFunction.NORMAL}
        offset={chromaticOffsetRef.current}
        radialModulation={true}
        modulationOffset={0.5}
      />

      <Vignette
        offset={vignetteOffset}
        darkness={vignetteDarkness}
        eskil={false}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}

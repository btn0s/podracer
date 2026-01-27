"use client";

import { EffectComposer, Noise } from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { useSpeedStore } from "../stores/speedStore";

export function SpeedEffects() {
  const speedRatio = useSpeedStore((state) => state.speedRatio);

  return (
    <EffectComposer>
      <Noise
        premultiply
        blendFunction={BlendFunction.ADD}
        opacity={0.02 * speedRatio}
      />
    </EffectComposer>
  );
}

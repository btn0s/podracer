"use client";

import { useFrame, useThree } from "@react-three/fiber";
import * as Tone from "tone";
import * as THREE from "three";

const _forward = new THREE.Vector3();
const _up = new THREE.Vector3();

export function AudioListenerSync() {
  const { camera } = useThree();

  useFrame(() => {
    Tone.Listener.positionX.value = camera.position.x;
    Tone.Listener.positionY.value = camera.position.y;
    Tone.Listener.positionZ.value = camera.position.z;

    _forward.set(0, 0, -1).applyQuaternion(camera.quaternion);
    Tone.Listener.forwardX.value = _forward.x;
    Tone.Listener.forwardY.value = _forward.y;
    Tone.Listener.forwardZ.value = _forward.z;

    _up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    Tone.Listener.upX.value = _up.x;
    Tone.Listener.upY.value = _up.y;
    Tone.Listener.upZ.value = _up.z;
  });

  return null;
}

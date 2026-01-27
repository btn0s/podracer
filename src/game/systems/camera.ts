import { Vector3, MathUtils, PerspectiveCamera } from "three";
import type { Object3D, Camera } from "three";
import { CachedNoise, updateCachedNoise } from "./noise";

export const CAMERA_TUNING = {
  armLength: 12,
  armLengthMax: 18,
  armHeight: 5,
  lookAheadDistance: 8,
  restFOV: 55,
  maxSpeedFOV: 105,
  fovSmoothing: 6,
  shakeAmplitudeXY: 0.25,
  shakeAmplitudeZ: 0.15,
  shakeFrequencyLow: 6,
  shakeFrequencyMid: 15,
  shakeFrequencyHigh: 35,
} as const;

export interface CameraState {
  currentFOV: number;
  initialized: boolean;
}

export function createCameraState(): CameraState {
  return {
    currentFOV: CAMERA_TUNING.restFOV,
    initialized: false,
  };
}

export function updateCameraArm(
  cameraArm: Object3D,
  speedRatio: number
): void {
  const dynamicArmLength = MathUtils.lerp(
    CAMERA_TUNING.armLength,
    CAMERA_TUNING.armLengthMax,
    speedRatio
  );
  cameraArm.position.set(0, CAMERA_TUNING.armHeight, dynamicArmLength);
}

export function applyCameraShake(
  worldPosition: Vector3,
  cachedNoise: CachedNoise,
  elapsedTime: number,
  speedRatio: number
): void {
  updateCachedNoise(cachedNoise, elapsedTime, CAMERA_TUNING, 3);
  
  const shakeIntensity = speedRatio * speedRatio;
  
  if (shakeIntensity > 0.001) {
    worldPosition.x += (cachedNoise.lowX * 0.5 + cachedNoise.midX * 0.3 + cachedNoise.highX * 0.2) 
      * shakeIntensity * CAMERA_TUNING.shakeAmplitudeXY;
    worldPosition.y += (cachedNoise.lowY * 0.5 + cachedNoise.midY * 0.3 + cachedNoise.highY * 0.2) 
      * shakeIntensity * CAMERA_TUNING.shakeAmplitudeXY;
    worldPosition.z += cachedNoise.lowZ * shakeIntensity * CAMERA_TUNING.shakeAmplitudeZ;
  }
}

export function updateCameraPosition(
  camera: Camera,
  cameraArm: Object3D,
  worldCamPos: Vector3
): void {
  cameraArm.getWorldPosition(worldCamPos);
  camera.position.copy(worldCamPos);
}

export function updateCameraLookAt(
  camera: Camera,
  meshPosition: Vector3,
  meshRotationY: number,
  lookAtTarget: Vector3
): void {
  lookAtTarget.set(
    meshPosition.x - Math.sin(meshRotationY) * CAMERA_TUNING.lookAheadDistance,
    meshPosition.y,
    meshPosition.z - Math.cos(meshRotationY) * CAMERA_TUNING.lookAheadDistance
  );
  camera.lookAt(lookAtTarget);
}

export function updateCameraFOV(
  camera: Camera,
  cameraState: CameraState,
  speedRatio: number,
  delta: number
): void {
  if (!(camera instanceof PerspectiveCamera)) return;
  
  const targetFOV = MathUtils.lerp(CAMERA_TUNING.restFOV, CAMERA_TUNING.maxSpeedFOV, speedRatio);
  const fovFactor = 1 - Math.exp(-CAMERA_TUNING.fovSmoothing * delta);
  cameraState.currentFOV = MathUtils.lerp(cameraState.currentFOV, targetFOV, fovFactor);
  
  if (Math.abs(camera.fov - cameraState.currentFOV) > 0.1) {
    camera.fov = cameraState.currentFOV;
    camera.updateProjectionMatrix();
  }
}

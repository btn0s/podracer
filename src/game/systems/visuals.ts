import { Vector3, MathUtils } from "three";
import type { Group } from "three";

export const VISUALS_TUNING = {
  engineRollAngle: Math.PI / 6,
  engineRollSpeed: 8,
  cockpitRestHeight: 0.4,
  cockpitPullHeight: 0,
  cockpitPullSpeed: 4,
} as const;

export const CABLE_ATTACH_POINTS = {
  leftEngine: new Vector3(-1.5, 0, 2),
  rightEngine: new Vector3(1.5, 0, 2),
  leftCockpit: new Vector3(-0.5, 0, 3.3),
  rightCockpit: new Vector3(0.5, 0, 3.3),
} as const;

export const MESH_TUNING = {
  hoverHeight: 1.0,
  smoothing: 50,
} as const;

export interface VisualsState {
  currentRoll: number;
}

export function createVisualsState(): VisualsState {
  return {
    currentRoll: 0,
  };
}

export function updateMeshPosition(
  mesh: Group,
  targetX: number,
  targetZ: number,
  delta: number,
  initialized: boolean
): boolean {
  const targetY = MESH_TUNING.hoverHeight;
  
  if (!initialized) {
    mesh.position.set(targetX, targetY, targetZ);
    return true;
  }
  
  const meshFactor = 1 - Math.exp(-MESH_TUNING.smoothing * delta);
  mesh.position.x += (targetX - mesh.position.x) * meshFactor;
  mesh.position.y += (targetY - mesh.position.y) * meshFactor;
  mesh.position.z += (targetZ - mesh.position.z) * meshFactor;
  
  return true;
}

export function updateMeshRotation(
  mesh: Group,
  moveAngle: number
): void {
  let angleDiff = moveAngle - mesh.rotation.y;
  while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
  while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
  mesh.rotation.y += angleDiff * VISUALS_TUNING.engineRollAngle;
}

export function updateEngineRoll(
  engineGroup: Group | null,
  visualsState: VisualsState,
  turn: number,
  delta: number
): void {
  const targetRoll = -turn * VISUALS_TUNING.engineRollAngle;
  visualsState.currentRoll = MathUtils.lerp(
    visualsState.currentRoll,
    targetRoll,
    VISUALS_TUNING.engineRollSpeed * delta
  );
  
  if (engineGroup) {
    engineGroup.rotation.z = visualsState.currentRoll;
  }
}

export function updateCockpitHeight(
  cockpit: Group | null,
  speedRatio: number,
  delta: number
): void {
  if (!cockpit) return;
  
  const targetHeight = MathUtils.lerp(
    VISUALS_TUNING.cockpitRestHeight,
    VISUALS_TUNING.cockpitPullHeight,
    speedRatio
  );
  cockpit.position.y = MathUtils.lerp(
    cockpit.position.y,
    targetHeight,
    VISUALS_TUNING.cockpitPullSpeed * delta
  );
}

export function updateCableEndPoints(
  leftCableEnd: Vector3,
  rightCableEnd: Vector3,
  currentRoll: number
): void {
  const cosRoll = Math.cos(currentRoll);
  const sinRoll = Math.sin(currentRoll);
  
  leftCableEnd.set(
    CABLE_ATTACH_POINTS.leftEngine.x * cosRoll - CABLE_ATTACH_POINTS.leftEngine.y * sinRoll,
    CABLE_ATTACH_POINTS.leftEngine.x * sinRoll + CABLE_ATTACH_POINTS.leftEngine.y * cosRoll,
    CABLE_ATTACH_POINTS.leftEngine.z
  );
  
  rightCableEnd.set(
    CABLE_ATTACH_POINTS.rightEngine.x * cosRoll - CABLE_ATTACH_POINTS.rightEngine.y * sinRoll,
    CABLE_ATTACH_POINTS.rightEngine.x * sinRoll + CABLE_ATTACH_POINTS.rightEngine.y * cosRoll,
    CABLE_ATTACH_POINTS.rightEngine.z
  );
}

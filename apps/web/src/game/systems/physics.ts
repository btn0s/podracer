import { MathUtils } from "three";
import type { RapierRigidBody } from "@react-three/rapier";
import { simplex2D } from "./noise";
import { DEATH_TUNING, BOOST_TUNING, HEAT_TUNING } from "../stores/gameStore";

export const PHYSICS_TUNING = {
  acceleration: 250,
  braking: 120,
  maxSpeed: 250,
  drag: 0.3,
  turnRateMax: 3.0,
  turnRateMin: 0.4,
  driftFactor: 0.25,
} as const;

export interface InputState {
  forward: number;
  turn: number;
  wantsBoost: boolean;
}

export interface PhysicsState {
  speed: number;
  speedRatio: number;
  moveAngle: number;
  isBoosting: boolean;
  isDrifting: boolean;
}

export interface PhysicsUpdate {
  newVelX: number;
  newVelZ: number;
  newMoveAngle: number;
  newSpeed: number;
  speedRatio: number;
  isBoosting: boolean;
  heatDelta: number;
}

export function updatePhysics(
  rigidBody: RapierRigidBody,
  input: InputState,
  currentMoveAngle: number,
  isDying: boolean,
  elapsedTime: number,
  delta: number
): PhysicsUpdate {
  const vel = rigidBody.linvel();
  let speed = Math.sqrt(vel.x ** 2 + vel.z ** 2);
  let turn = input.turn;
  
  let effectiveMaxSpeed = PHYSICS_TUNING.maxSpeed;
  let effectiveDrag = PHYSICS_TUNING.drag;
  
  if (isDying) {
    effectiveMaxSpeed = PHYSICS_TUNING.maxSpeed * 0.3;
    effectiveDrag = PHYSICS_TUNING.drag * DEATH_TUNING.deathDragMultiplier;
    const noise = simplex2D(elapsedTime * DEATH_TUNING.deathSteerNoiseFreq, 0);
    turn += noise * DEATH_TUNING.deathSteerNoise;
  } else if (input.wantsBoost) {
    effectiveMaxSpeed = PHYSICS_TUNING.maxSpeed * BOOST_TUNING.speedMultiplier;
  }
  
  const speedRatio = Math.min(speed / PHYSICS_TUNING.maxSpeed, 1);
  
  let moveAngle = currentMoveAngle;
  if (speed > 0.5) {
    moveAngle = Math.atan2(-vel.x, -vel.z);
  }

  const turnRate = MathUtils.lerp(PHYSICS_TUNING.turnRateMax, PHYSICS_TUNING.turnRateMin, speedRatio);
  moveAngle -= turn * turnRate * delta;

  const isBoosting = input.wantsBoost && input.forward > 0 && speed > 10;

  if (input.forward > 0 && !isDying) {
    const boostAccel = isBoosting ? PHYSICS_TUNING.acceleration * BOOST_TUNING.boostAccelMultiplier : 0;
    const normalAccel = PHYSICS_TUNING.acceleration * (1 - speedRatio);
    speed += (normalAccel + boostAccel) * delta;
  } else if (input.forward < 0) {
    speed -= PHYSICS_TUNING.braking * delta;
  }

  speed *= 1 - effectiveDrag * delta;
  speed = Math.max(0, Math.min(speed, effectiveMaxSpeed));

  let heatDelta = 0;
  if (isBoosting) {
    heatDelta = HEAT_TUNING.heatBuildRate * delta;
  } else if (!isDying) {
    const isDrifting = Math.abs(turn) > 0.1 && speed > HEAT_TUNING.driftSpeedThreshold;
    if (isDrifting) {
      heatDelta = -HEAT_TUNING.driftCoolingRate * delta;
    } else {
      heatDelta = -HEAT_TUNING.heatDecayRate * delta;
    }
  }

  const newVelX = -Math.sin(moveAngle) * speed;
  const newVelZ = -Math.cos(moveAngle) * speed;

  return {
    newVelX,
    newVelZ,
    newMoveAngle: moveAngle,
    newSpeed: speed,
    speedRatio,
    isBoosting,
    heatDelta,
  };
}

export function applyPhysicsToRigidBody(
  rigidBody: RapierRigidBody,
  newVelX: number,
  newVelZ: number
): void {
  const currentVel = rigidBody.linvel();
  rigidBody.setLinvel({ x: newVelX, y: currentVel.y, z: newVelZ }, true);
}

export function resetRigidBody(
  rigidBody: RapierRigidBody,
  position: [number, number, number]
): void {
  rigidBody.setTranslation({ x: position[0], y: position[1], z: position[2] }, true);
  rigidBody.setLinvel({ x: 0, y: 0, z: 0 }, true);
  rigidBody.setAngvel({ x: 0, y: 0, z: 0 }, true);
  rigidBody.resetForces(true);
  rigidBody.resetTorques(true);
}

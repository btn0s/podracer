"use client";

import { RigidBody, BallCollider } from "@react-three/rapier";
import type { CollisionEnterPayload } from "@react-three/rapier";
import { useRef, useMemo, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group, Object3D } from "three";
import { Vector3, MathUtils, PerspectiveCamera } from "three";
import { Cable } from "./components/Cable";
import { ExhaustParticles } from "./components/ExhaustParticles";
import { DustParticles } from "./components/DustParticles";
import { Controls } from "./Scene";
import { useSpeedStore } from "./stores/speedStore";
import { useEngineStore, ENGINE_TUNING, BOOST_TUNING } from "./stores/engineStore";

function simplex2D(x: number, y: number): number {
  const F2 = 0.5 * (Math.sqrt(3) - 1);
  const G2 = (3 - Math.sqrt(3)) / 6;
  
  const s = (x + y) * F2;
  const i = Math.floor(x + s);
  const j = Math.floor(y + s);
  
  const t = (i + j) * G2;
  const X0 = i - t;
  const Y0 = j - t;
  const x0 = x - X0;
  const y0 = y - Y0;
  
  const i1 = x0 > y0 ? 1 : 0;
  const j1 = x0 > y0 ? 0 : 1;
  
  const x1 = x0 - i1 + G2;
  const y1 = y0 - j1 + G2;
  const x2 = x0 - 1 + 2 * G2;
  const y2 = y0 - 1 + 2 * G2;
  
  const hash = (n: number) => {
    const h = Math.sin(n * 127.1 + n * 311.7) * 43758.5453;
    return h - Math.floor(h);
  };
  
  const grad = (h: number, gx: number, gy: number) => {
    const angle = h * Math.PI * 2;
    return Math.cos(angle) * gx + Math.sin(angle) * gy;
  };
  
  let n0 = 0, n1 = 0, n2 = 0;
  
  let t0 = 0.5 - x0 * x0 - y0 * y0;
  if (t0 >= 0) {
    t0 *= t0;
    n0 = t0 * t0 * grad(hash(i + j * 57), x0, y0);
  }
  
  let t1 = 0.5 - x1 * x1 - y1 * y1;
  if (t1 >= 0) {
    t1 *= t1;
    n1 = t1 * t1 * grad(hash((i + i1) + (j + j1) * 57), x1, y1);
  }
  
  let t2 = 0.5 - x2 * x2 - y2 * y2;
  if (t2 >= 0) {
    t2 *= t2;
    n2 = t2 * t2 * grad(hash((i + 1) + (j + 1) * 57), x2, y2);
  }
  
  return 70 * (n0 + n1 + n2);
}

const LEFT_ENGINE_CABLE_ATTACH = new Vector3(-1.5, 0, 2);
const RIGHT_ENGINE_CABLE_ATTACH = new Vector3(1.5, 0, 2);
const LEFT_COCKPIT_CABLE_ATTACH = new Vector3(-0.5, 0, 3.3);
const RIGHT_COCKPIT_CABLE_ATTACH = new Vector3(0.5, 0, 3.3);

const HOVER_HEIGHT = 1.0;
const MESH_SMOOTHING = 50;

const TUNING = {
  acceleration: 250,
  braking: 120,
  maxSpeed: 250,
  drag: 0.3,
  turnRateMax: 3.0,
  turnRateMin: 0.4,
  driftFactor: 0.25,
};

const CAMERA = {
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
};

const VISUALS = {
  engineRollAngle: Math.PI / 6,
  engineRollSpeed: 8,
  cockpitRestHeight: 0.4,
  cockpitPullHeight: 0,
  cockpitPullSpeed: 4,
};

interface PodracerControllerProps {
  sphereRadius?: number;
  cableSegments?: number;
  position?: [number, number, number];
  physicsRef?: React.RefObject<RapierRigidBody | null>;
}

export default function PodracerController({
  sphereRadius = 1,
  cableSegments = 10,
  position = [0, 3, 0],
  physicsRef,
}: PodracerControllerProps) {
  const internalRef = useRef<RapierRigidBody>(null);
  const sphereRef = physicsRef ?? internalRef;
  const meshGroupRef = useRef<Group>(null);
  const engineGroupRef = useRef<Group>(null);
  const cockpitRef = useRef<Group>(null);
  const cameraArmRef = useRef<Object3D>(null);
  const [, getKeys] = useKeyboardControls<Controls>();
  const setSpeedRatio = useSpeedStore((state) => state.setSpeedRatio);
  const { camera } = useThree();

  const {
    engines,
    isBoosting: storeIsBoosting,
    isDying,
    needsRespawn,
    damageBothEngines,
    healEngine,
    setIsBoosting,
    updateDeath,
    clearRespawn,
    reset: resetEngines,
    getAliveEngineCount,
    getDestroyedSide,
  } = useEngineStore();

  const moveAngle = useRef(0);
  const currentRoll = useRef(0);
  const cameraInitialized = useRef(false);
  const currentFOV = useRef(CAMERA.restFOV);

  const handleCollision = useCallback((payload: CollisionEnterPayload) => {
    if (!sphereRef.current || !meshGroupRef.current) return;
    
    const vel = sphereRef.current.linvel();
    const speed = Math.sqrt(vel.x ** 2 + vel.z ** 2);
    
    if (speed < ENGINE_TUNING.collisionSpeedThreshold) return;
    
    const manifold = payload.manifold;
    const contactPoint = manifold.solverContactPoint(0);
    if (!contactPoint) return;
    
    const podPos = meshGroupRef.current.position;
    const podRotY = meshGroupRef.current.rotation.y;
    
    const toContactX = contactPoint.x - podPos.x;
    const toContactZ = contactPoint.z - podPos.z;
    
    const rightX = -Math.cos(podRotY);
    const rightZ = Math.sin(podRotY);
    const dotRight = toContactX * rightX + toContactZ * rightZ;
    
    const hitSide = dotRight > 0 ? "right" : "left";
    const damage = (speed - ENGINE_TUNING.collisionSpeedThreshold) * ENGINE_TUNING.collisionDamageMultiplier;
    
    useEngineStore.getState().damageEngine(hitSide, damage);
  }, []);

  const leftCableStart = useMemo(() => LEFT_COCKPIT_CABLE_ATTACH.clone(), []);
  const leftCableEnd = useMemo(() => LEFT_ENGINE_CABLE_ATTACH.clone(), []);
  const rightCableStart = useMemo(() => RIGHT_COCKPIT_CABLE_ATTACH.clone(), []);
  const rightCableEnd = useMemo(() => RIGHT_ENGINE_CABLE_ATTACH.clone(), []);

  const scratchVectors = useMemo(
    () => ({
      targetPos: new Vector3(),
      worldCamPos: new Vector3(),
      lookAtTarget: new Vector3(),
    }),
    []
  );

  useFrame((state, delta) => {
    if (!sphereRef.current || !meshGroupRef.current || !cameraArmRef.current) return;

    const sphere = sphereRef.current;
    const mesh = meshGroupRef.current;
    const cameraArm = cameraArmRef.current;
    const v = scratchVectors;

    if (needsRespawn) {
      sphere.setTranslation({ x: position[0], y: position[1], z: position[2] }, true);
      sphere.setLinvel({ x: 0, y: 0, z: 0 }, true);
      sphere.setAngvel({ x: 0, y: 0, z: 0 }, true);
      moveAngle.current = 0;
      mesh.rotation.y = 0;
      currentRoll.current = 0;
      resetEngines();
      clearRespawn();
      return;
    }

    updateDeath(delta);
    
    const aliveEngines = getAliveEngineCount();
    const destroyedSide = getDestroyedSide();

    const pos = sphere.translation();
    v.targetPos.set(pos.x, HOVER_HEIGHT, pos.z);
    
    if (!cameraInitialized.current) {
      mesh.position.copy(v.targetPos);
      cameraInitialized.current = true;
    } else {
      const meshFactor = 1 - Math.exp(-MESH_SMOOTHING * delta);
      mesh.position.lerp(v.targetPos, meshFactor);
    }

    const keys = getKeys();
    const forward = (keys.forward ? 1 : 0) - (keys.back ? 1 : 0);
    let turn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const canBoost = aliveEngines === 2 && !isDying;
    const wantsBoost = keys.boost && canBoost;

    const vel = sphere.linvel();
    let speed = Math.sqrt(vel.x ** 2 + vel.z ** 2);
    
    let effectiveMaxSpeed = TUNING.maxSpeed;
    let effectiveDrag = TUNING.drag;
    
    if (isDying) {
      effectiveMaxSpeed = TUNING.maxSpeed * 0.3;
      effectiveDrag = TUNING.drag * ENGINE_TUNING.deathDragMultiplier;
      const now = state.clock.elapsedTime;
      const noise = simplex2D(now * ENGINE_TUNING.deathSteerNoiseFreq, 0);
      turn += noise * ENGINE_TUNING.deathSteerNoise;
    } else if (aliveEngines === 1) {
      effectiveMaxSpeed = TUNING.maxSpeed * ENGINE_TUNING.oneEngineSpeedPenalty;
      const pullDirection = destroyedSide === "left" ? -1 : 1;
      turn += pullDirection * ENGINE_TUNING.oneEnginePullStrength * delta * 60;
    } else if (wantsBoost) {
      effectiveMaxSpeed = TUNING.maxSpeed * BOOST_TUNING.speedMultiplier;
    }
    
    const speedRatio = Math.min(speed / TUNING.maxSpeed, 1);
    setSpeedRatio(speedRatio);

    if (speed > 0.5) {
      moveAngle.current = Math.atan2(-vel.x, -vel.z);
    }

    const turnRate = MathUtils.lerp(TUNING.turnRateMax, TUNING.turnRateMin, speedRatio);
    moveAngle.current -= turn * turnRate * delta;

    const isBoosting = wantsBoost && forward > 0 && speed > 10;
    setIsBoosting(isBoosting);

    if (forward > 0 && !isDying) {
      const boostAccel = isBoosting ? TUNING.acceleration * BOOST_TUNING.boostAccelMultiplier : 0;
      const normalAccel = TUNING.acceleration * (1 - speedRatio);
      speed += (normalAccel + boostAccel) * delta;
    } else if (forward < 0) {
      speed -= TUNING.braking * delta;
    }

    speed *= 1 - effectiveDrag * delta;
    speed = Math.max(0, Math.min(speed, effectiveMaxSpeed));

    if (isBoosting) {
      damageBothEngines(ENGINE_TUNING.boostHeatDamage * delta);
    } else if (!isDying) {
      const isDrifting = Math.abs(turn) > 0.1 && speed > ENGINE_TUNING.driftSpeedThreshold;
      if (isDrifting) {
        healEngine("left", ENGINE_TUNING.driftCooling * delta);
        healEngine("right", ENGINE_TUNING.driftCooling * delta);
      }
    }

    const newVelX = -Math.sin(moveAngle.current) * speed;
    const newVelZ = -Math.cos(moveAngle.current) * speed;
    sphere.setLinvel({ x: newVelX, y: vel.y, z: newVelZ }, true);

    let angleDiff = moveAngle.current - mesh.rotation.y;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    mesh.rotation.y += angleDiff * TUNING.driftFactor;

    const targetRoll = -turn * VISUALS.engineRollAngle;
    currentRoll.current = MathUtils.lerp(
      currentRoll.current,
      targetRoll,
      VISUALS.engineRollSpeed * delta
    );
    if (engineGroupRef.current) {
      engineGroupRef.current.rotation.z = currentRoll.current;
    }

    if (cockpitRef.current) {
      const targetHeight = MathUtils.lerp(
        VISUALS.cockpitRestHeight,
        VISUALS.cockpitPullHeight,
        speedRatio
      );
      cockpitRef.current.position.y = MathUtils.lerp(
        cockpitRef.current.position.y,
        targetHeight,
        VISUALS.cockpitPullSpeed * delta
      );
    }

    const cosRoll = Math.cos(currentRoll.current);
    const sinRoll = Math.sin(currentRoll.current);
    leftCableEnd.set(
      LEFT_ENGINE_CABLE_ATTACH.x * cosRoll -
        LEFT_ENGINE_CABLE_ATTACH.y * sinRoll,
      LEFT_ENGINE_CABLE_ATTACH.x * sinRoll +
        LEFT_ENGINE_CABLE_ATTACH.y * cosRoll,
      LEFT_ENGINE_CABLE_ATTACH.z
    );
    rightCableEnd.set(
      RIGHT_ENGINE_CABLE_ATTACH.x * cosRoll -
        RIGHT_ENGINE_CABLE_ATTACH.y * sinRoll,
      RIGHT_ENGINE_CABLE_ATTACH.x * sinRoll +
        RIGHT_ENGINE_CABLE_ATTACH.y * cosRoll,
      RIGHT_ENGINE_CABLE_ATTACH.z
    );

    const dynamicArmLength = MathUtils.lerp(CAMERA.armLength, CAMERA.armLengthMax, speedRatio);
    cameraArm.position.set(0, CAMERA.armHeight, dynamicArmLength);
    cameraArm.getWorldPosition(v.worldCamPos);
    
    const now = state.clock.elapsedTime;
    const shakeIntensity = speedRatio * speedRatio;
    if (shakeIntensity > 0.001) {
      const lowX = simplex2D(now * CAMERA.shakeFrequencyLow, 0);
      const lowY = simplex2D(0, now * CAMERA.shakeFrequencyLow);
      const midX = simplex2D(now * CAMERA.shakeFrequencyMid, 100);
      const midY = simplex2D(100, now * CAMERA.shakeFrequencyMid);
      const highX = simplex2D(now * CAMERA.shakeFrequencyHigh, 200);
      const highY = simplex2D(200, now * CAMERA.shakeFrequencyHigh);
      const lowZ = simplex2D(now * CAMERA.shakeFrequencyLow, 300);
      
      v.worldCamPos.x += (lowX * 0.5 + midX * 0.3 + highX * 0.2) * shakeIntensity * CAMERA.shakeAmplitudeXY;
      v.worldCamPos.y += (lowY * 0.5 + midY * 0.3 + highY * 0.2) * shakeIntensity * CAMERA.shakeAmplitudeXY;
      v.worldCamPos.z += lowZ * shakeIntensity * CAMERA.shakeAmplitudeZ;
    }
    
    camera.position.copy(v.worldCamPos);
    
    // Look ahead of the racer
    v.lookAtTarget.set(
      mesh.position.x - Math.sin(mesh.rotation.y) * CAMERA.lookAheadDistance,
      mesh.position.y,
      mesh.position.z - Math.cos(mesh.rotation.y) * CAMERA.lookAheadDistance
    );
    camera.lookAt(v.lookAtTarget);
    
    // FOV based on speed
    const targetFOV = MathUtils.lerp(CAMERA.restFOV, CAMERA.maxSpeedFOV, speedRatio);
    const fovFactor = 1 - Math.exp(-CAMERA.fovSmoothing * delta);
    currentFOV.current = MathUtils.lerp(currentFOV.current, targetFOV, fovFactor);
    if (camera instanceof PerspectiveCamera) {
      camera.fov = currentFOV.current;
      camera.updateProjectionMatrix();
    }
  });

  return (
    <>
      <RigidBody
        ref={sphereRef}
        position={position}
        type="dynamic"
        colliders={false}
        restitution={0}
        friction={0.05}
        linearDamping={0.3}
        angularDamping={10}
        lockRotations
        canSleep={false}
        ccd={true}
        mass={1}
        onCollisionEnter={handleCollision}
      >
        <BallCollider args={[sphereRadius]} />
      </RigidBody>

      <group ref={meshGroupRef}>
        <object3D ref={cameraArmRef} />

        <group ref={engineGroupRef}>
          {!engines.left.isDestroyed && (
            <mesh position={[-1.5, 0, 0]} castShadow>
              <boxGeometry args={[2, 0.5, 4]} />
              <meshStandardMaterial color="orange" />
            </mesh>
          )}

          {!engines.right.isDestroyed && (
            <mesh position={[1.5, 0, 0]} castShadow>
              <boxGeometry args={[2, 0.5, 4]} />
              <meshStandardMaterial color="orange" />
            </mesh>
          )}

          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[3, 0.2, 0.2]} />
            <meshStandardMaterial color="gray" />
          </mesh>
        </group>

        <group ref={cockpitRef} position={[0, VISUALS.cockpitRestHeight, 4]}>
          <mesh castShadow>
            <boxGeometry args={[1, 0.5, 2]} />
            <meshStandardMaterial color="blue" />
          </mesh>
        </group>

        {!engines.left.isDestroyed && (
          <Cable
            startPos={leftCableStart}
            endPos={leftCableEnd}
            segments={cableSegments}
            radius={0.025}
          />
        )}
        {!engines.right.isDestroyed && (
          <Cable
            startPos={rightCableStart}
            endPos={rightCableEnd}
            segments={cableSegments}
            radius={0.025}
          />
        )}
      </group>

      <ExhaustParticles podracerRef={meshGroupRef} engineGroupRef={engineGroupRef} />
      <DustParticles podracerRef={meshGroupRef} />
    </>
  );
}

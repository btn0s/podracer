"use client";

import { RigidBody, BallCollider } from "@react-three/rapier";
import type { CollisionEnterPayload } from "@react-three/rapier";
import { useRef, useMemo, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group, Object3D } from "three";
import { Vector3, Quaternion } from "three";
import { Cable } from "./components/Cable";
import { ExhaustParticles } from "./components/ExhaustParticles";
import { DustParticles } from "./components/DustParticles";
import { Controls } from "./Scene";
import { useGameStore, COLLISION_TUNING } from "./stores/gameStore";
import {
  updatePhysics,
  applyPhysicsToRigidBody,
  resetRigidBody,
  PHYSICS_TUNING,
} from "./systems/physics";
import {
  updateCameraArm,
  applyCameraShake,
  updateCameraPosition,
  updateCameraLookAt,
  updateCameraFOV,
  createCameraState,
  CAMERA_TUNING,
} from "./systems/camera";
import {
  updateMeshPosition,
  updateEngineRoll,
  updateCockpitHeight,
  updateCableEndPoints,
  createVisualsState,
  CABLE_ATTACH_POINTS,
  VISUALS_TUNING,
} from "./systems/visuals";
import { createCachedNoise } from "./systems/noise";

interface MovementData {
  x: number;
  y: number;
  z: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  rotW: number;
  heat: number;
  speedRatio: number;
  isBoosting: boolean;
  playerState: string;
}

interface PodracerControllerProps {
  sphereRadius?: number;
  cableSegments?: number;
  position?: [number, number, number];
  physicsRef?: React.RefObject<RapierRigidBody | null>;
  engineGroupRef?: React.RefObject<Group | null>;
  onMovement?: (data: MovementData) => void;
}

// Send network updates at ~20Hz (every 3rd frame at 60fps)
const NETWORK_SEND_INTERVAL = 3;

export default function PodracerController({
  sphereRadius = 1,
  cableSegments = 10,
  position = [0, 3, 0],
  physicsRef,
  engineGroupRef: externalEngineRef,
  onMovement,
}: PodracerControllerProps) {
  const internalRef = useRef<RapierRigidBody>(null);
  const sphereRef = physicsRef ?? internalRef;
  const meshGroupRef = useRef<Group>(null);
  const internalEngineRef = useRef<Group>(null);
  const engineGroupRef = externalEngineRef ?? internalEngineRef;
  const cockpitRef = useRef<Group>(null);
  const cameraArmRef = useRef<Object3D>(null);
  const [, getKeys] = useKeyboardControls<Controls>();
  const { camera } = useThree();

  const {
    playerState,
    setSpeedRatio,
    addHeat,
    coolHeat,
    tickStateTimer,
    tickOverheatTimer,
    setIsBoosting,
    respawn,
  } = useGameStore();

  const moveAngleRef = useRef(0);
  const visualsState = useRef(createVisualsState());
  const cameraState = useRef(createCameraState());
  const cachedNoiseRef = useRef(createCachedNoise());
  const networkFrameCounter = useRef(0);
  const networkQuaternion = useMemo(() => new Quaternion(), []);

  const handleCollision = useCallback((payload: CollisionEnterPayload) => {
    if (!sphereRef.current || !meshGroupRef.current) return;
    
    const { playerState, die } = useGameStore.getState();
    if (playerState !== "alive") return;
    
    const vel = sphereRef.current.linvel();
    const speed = Math.sqrt(vel.x ** 2 + vel.z ** 2);
    
    if (speed >= COLLISION_TUNING.lethalImpactSpeed) {
      die();
    }
  }, []);

  const leftCableStart = useMemo(() => CABLE_ATTACH_POINTS.leftCockpit.clone(), []);
  const leftCableEnd = useMemo(() => CABLE_ATTACH_POINTS.leftEngine.clone(), []);
  const rightCableStart = useMemo(() => CABLE_ATTACH_POINTS.rightCockpit.clone(), []);
  const rightCableEnd = useMemo(() => CABLE_ATTACH_POINTS.rightEngine.clone(), []);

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

    tickStateTimer(delta);
    
    if (playerState === "respawning") {
      resetRigidBody(sphere, position);
      moveAngleRef.current = 0;
      mesh.rotation.y = 0;
      visualsState.current.currentRoll = 0;
      respawn();
      return;
    }
    
    const isDying = playerState === "dying";
    const pos = sphere.translation();
    
    cameraState.current.initialized = updateMeshPosition(
      mesh,
      pos.x,
      pos.z,
      delta,
      cameraState.current.initialized
    );

    const keys = getKeys();
    const forward = (keys.forward ? 1 : 0) - (keys.back ? 1 : 0);
    const turn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const wantsBoost = keys.boost && !isDying;

    const physicsResult = updatePhysics(
      sphere,
      { forward, turn, wantsBoost },
      moveAngleRef.current,
      isDying,
      state.clock.elapsedTime,
      delta
    );

    moveAngleRef.current = physicsResult.newMoveAngle;
    setSpeedRatio(physicsResult.speedRatio);
    setIsBoosting(physicsResult.isBoosting);

    if (physicsResult.heatDelta > 0) {
      addHeat(physicsResult.heatDelta);
    } else if (physicsResult.heatDelta < 0) {
      coolHeat(-physicsResult.heatDelta);
    }

    tickOverheatTimer(delta, physicsResult.isBoosting);

    applyPhysicsToRigidBody(sphere, physicsResult.newVelX, physicsResult.newVelZ);

    let angleDiff = moveAngleRef.current - mesh.rotation.y;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    mesh.rotation.y += angleDiff * PHYSICS_TUNING.driftFactor;

    updateEngineRoll(engineGroupRef.current, visualsState.current, turn, delta);
    updateCockpitHeight(cockpitRef.current, physicsResult.speedRatio, delta);
    updateCableEndPoints(leftCableEnd, rightCableEnd, visualsState.current.currentRoll);

    updateCameraArm(cameraArm, physicsResult.speedRatio);
    updateCameraPosition(camera, cameraArm, v.worldCamPos);
    applyCameraShake(v.worldCamPos, cachedNoiseRef.current, state.clock.elapsedTime, physicsResult.speedRatio);
    camera.position.copy(v.worldCamPos);
    updateCameraLookAt(camera, mesh.position, mesh.rotation.y, v.lookAtTarget);
    updateCameraFOV(camera, cameraState.current, physicsResult.speedRatio, delta);

    if (onMovement) {
      networkFrameCounter.current++;
      if (networkFrameCounter.current >= NETWORK_SEND_INTERVAL) {
        networkFrameCounter.current = 0;
        networkQuaternion.setFromAxisAngle(new Vector3(0, 1, 0), mesh.rotation.y);
        const { heat, isBoosting } = useGameStore.getState();
        onMovement({
          x: pos.x,
          y: pos.y,
          z: pos.z,
          rotX: networkQuaternion.x,
          rotY: networkQuaternion.y,
          rotZ: networkQuaternion.z,
          rotW: networkQuaternion.w,
          heat,
          speedRatio: physicsResult.speedRatio,
          isBoosting,
          playerState,
        });
      }
    }
  });

  return (
    <>
      <RigidBody
        ref={sphereRef}
        position={position}
        type="dynamic"
        colliders={false}
        restitution={0.3}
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
          <mesh position={[-1.5, 0, 0]} castShadow>
            <boxGeometry args={[2, 0.5, 4]} />
            <meshStandardMaterial color="orange" />
          </mesh>

          <mesh position={[1.5, 0, 0]} castShadow>
            <boxGeometry args={[2, 0.5, 4]} />
            <meshStandardMaterial color="orange" />
          </mesh>

          <mesh position={[0, 0, 0]} castShadow>
            <boxGeometry args={[3, 0.2, 0.2]} />
            <meshStandardMaterial color="gray" />
          </mesh>
        </group>

        <group ref={cockpitRef} position={[0, VISUALS_TUNING.cockpitRestHeight, 4]}>
          <mesh castShadow>
            <boxGeometry args={[1, 0.5, 2]} />
            <meshStandardMaterial color="blue" />
          </mesh>
        </group>

        <Cable
          startPos={leftCableStart}
          endPos={leftCableEnd}
          segments={cableSegments}
          radius={0.025}
        />
        <Cable
          startPos={rightCableStart}
          endPos={rightCableEnd}
          segments={cableSegments}
          radius={0.025}
        />
      </group>

      <ExhaustParticles podracerRef={meshGroupRef} engineGroupRef={engineGroupRef} />
      <DustParticles podracerRef={meshGroupRef} />
    </>
  );
}

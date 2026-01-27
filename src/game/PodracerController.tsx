"use client";

import { RigidBody, BallCollider, useRapier } from "@react-three/rapier";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useKeyboardControls } from "@react-three/drei";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group } from "three";
import { Vector3, MathUtils } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Cable } from "./components/Cable";
import { Controls } from "./Scene";

const LEFT_ENGINE_CABLE_ATTACH = new Vector3(-1.5, 0, 2);
const RIGHT_ENGINE_CABLE_ATTACH = new Vector3(1.5, 0, 2);
const LEFT_COCKPIT_CABLE_ATTACH = new Vector3(-0.5, 0, 3.3);
const RIGHT_COCKPIT_CABLE_ATTACH = new Vector3(0.5, 0, 3.3);

const RAY_DOWN = new Vector3(0, -1, 0);
const GROUND_CHECK_DISTANCE = 1.5;
const HOVER_HEIGHT = 1.0;
const MESH_SMOOTHING = 50;

const TUNING = {
  acceleration: 800,
  maxSpeed: 400,
  turnSpeedMax: 3.5,
  turnSpeedMin: 0.3,
  forwardDrag: 0.15,
  lateralDrag: 5,
  airControlMultiplier: 0.3,
};

const CAMERA = {
  chaseDistance: 28,
  chaseHeight: 10,
  positionSmoothing: 6,
  returnDelay: 0.8,
};

const VISUALS = {
  engineRollAngle: Math.PI / 6,
  engineRollSpeed: 8,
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
  const orbitRef = useRef<OrbitControlsImpl>(null);
  const [, getKeys] = useKeyboardControls<Controls>();
  const { world } = useRapier();

  const heading = useRef(0);
  const currentRoll = useRef(0);
  const isUserOrbiting = useRef(false);
  const orbitEndTime = useRef(0);
  const clockElapsedRef = useRef(0);
  const cameraInitialized = useRef(false);

  const leftCableStart = useMemo(() => LEFT_COCKPIT_CABLE_ATTACH.clone(), []);
  const leftCableEnd = useMemo(() => LEFT_ENGINE_CABLE_ATTACH.clone(), []);
  const rightCableStart = useMemo(() => RIGHT_COCKPIT_CABLE_ATTACH.clone(), []);
  const rightCableEnd = useMemo(() => RIGHT_ENGINE_CABLE_ATTACH.clone(), []);

  const scratchVectors = useMemo(
    () => ({
      targetPos: new Vector3(),
      forwardDir: new Vector3(),
      rightDir: new Vector3(),
      impulseVec: new Vector3(),
      velVec: new Vector3(),
      dragVec: new Vector3(),
      rayOrigin: new Vector3(),
      behindDir: new Vector3(),
      targetCamPos: new Vector3(),
    }),
    []
  );

  useFrame((state, delta) => {
    clockElapsedRef.current = state.clock.elapsedTime;

    if (!sphereRef.current || !meshGroupRef.current) return;

    const sphere = sphereRef.current;
    const mesh = meshGroupRef.current;
    const v = scratchVectors;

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
    const turn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

    const sinH = Math.sin(heading.current);
    const cosH = Math.cos(heading.current);
    v.forwardDir.set(-sinH, 0, -cosH);
    v.rightDir.set(-cosH, 0, sinH);

    const velocity = sphere.linvel();
    const speed = Math.sqrt(velocity.x ** 2 + velocity.z ** 2);
    v.velVec.set(velocity.x, 0, velocity.z);
    const forwardSpeed = v.velVec.dot(v.forwardDir);
    const lateralSpeed = v.velVec.dot(v.rightDir);

    const forwardSpeedAbs = Math.abs(forwardSpeed);
    const turnSpeedRatio = Math.min(forwardSpeedAbs / TUNING.maxSpeed, 1);
    const turnFalloff = turnSpeedRatio * turnSpeedRatio;
    const turnRate = MathUtils.lerp(
      TUNING.turnSpeedMax,
      TUNING.turnSpeedMin,
      turnFalloff
    );
    heading.current -= turn * turnRate * delta;

    if (forward !== 0) {
      const accelSpeedRatio = speed / TUNING.maxSpeed;
      const accelFalloff = Math.max(0, 1 - accelSpeedRatio * accelSpeedRatio);
      v.impulseVec
        .copy(v.forwardDir)
        .multiplyScalar(forward * TUNING.acceleration * delta * accelFalloff);
      sphere.applyImpulse(v.impulseVec, true);
    }

    const forwardDragMag = -forwardSpeed * TUNING.forwardDrag * delta;
    const lateralDragMag = -lateralSpeed * TUNING.lateralDrag * delta;
    v.dragVec.set(
      v.forwardDir.x * forwardDragMag + v.rightDir.x * lateralDragMag,
      0,
      v.forwardDir.z * forwardDragMag + v.rightDir.z * lateralDragMag
    );
    sphere.applyImpulse(v.dragVec, true);

    mesh.rotation.y = heading.current;

    const targetRoll = -turn * VISUALS.engineRollAngle;
    currentRoll.current = MathUtils.lerp(
      currentRoll.current,
      targetRoll,
      VISUALS.engineRollSpeed * delta
    );
    if (engineGroupRef.current) {
      engineGroupRef.current.rotation.z = currentRoll.current;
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

    v.rayOrigin.set(pos.x, pos.y, pos.z);
    const hit = world.castRay(
      {
        origin: v.rayOrigin,
        dir: RAY_DOWN,
        pointAt: (t: number) =>
          v.rayOrigin.clone().addScaledVector(RAY_DOWN, t),
      },
      GROUND_CHECK_DISTANCE,
      true
    );
    const isGrounded = hit !== null;

    if (!isGrounded && forward !== 0) {
      v.impulseVec
        .copy(v.forwardDir)
        .multiplyScalar(
          forward * TUNING.acceleration * delta * TUNING.airControlMultiplier
        );
      sphere.applyImpulse(v.impulseVec, true);
    }

    const now = state.clock.elapsedTime;
    const shouldChase =
      !isUserOrbiting.current && now - orbitEndTime.current > CAMERA.returnDelay;

    if (shouldChase) {
      v.behindDir.set(sinH, 0, cosH);
      v.targetCamPos.set(
        mesh.position.x + v.behindDir.x * CAMERA.chaseDistance,
        HOVER_HEIGHT + CAMERA.chaseHeight,
        mesh.position.z + v.behindDir.z * CAMERA.chaseDistance
      );
      const posFactor = 1 - Math.exp(-CAMERA.positionSmoothing * delta);
      state.camera.position.lerp(v.targetCamPos, posFactor);
      state.camera.lookAt(mesh.position);
    }

    if (orbitRef.current) {
      orbitRef.current.target.set(pos.x, pos.y, pos.z);
    }
  });

  const handleOrbitStart = () => {
    isUserOrbiting.current = true;
  };

  const handleOrbitEnd = () => {
    isUserOrbiting.current = false;
    orbitEndTime.current = clockElapsedRef.current;
  };

  return (
    <>
      <OrbitControls
        ref={orbitRef}
        enablePan={false}
        minDistance={10}
        maxDistance={50}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={0.3}
        onStart={handleOrbitStart}
        onEnd={handleOrbitEnd}
      />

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
      >
        <BallCollider args={[sphereRadius]} />
      </RigidBody>

      <group ref={meshGroupRef}>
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

        <mesh position={[0, 0, 4]} castShadow>
          <boxGeometry args={[1, 0.5, 2]} />
          <meshStandardMaterial color="blue" />
        </mesh>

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
    </>
  );
}

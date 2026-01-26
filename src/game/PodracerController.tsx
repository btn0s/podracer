"use client";

import { RigidBody, BallCollider, useRapier } from "@react-three/rapier";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useKeyboardControls } from "@react-three/drei";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group, Mesh } from "three";
import { Vector3, MathUtils } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Cable } from "./components/Cable";
import { Controls } from "./Scene";

const LEFT_ENGINE_CABLE_ATTACH = new Vector3(-1.5, 0, 2);
const RIGHT_ENGINE_CABLE_ATTACH = new Vector3(1.5, 0, 2);
const LEFT_COCKPIT_CABLE_ATTACH = new Vector3(-0.5, 0, 3.3);
const RIGHT_COCKPIT_CABLE_ATTACH = new Vector3(0.5, 0, 3.3);

const TUNING = {
  acceleration: 200,
  maxSpeed: 150,
  turnSpeed: 1.5,
  forwardDrag: 0.2,
  lateralDrag: 4,
  airControlMultiplier: 0.3,
};

const CAMERA = {
  chaseDistance: 20,
  chaseHeight: 8,
  chaseLerpSpeed: 3,
  returnDelay: 1.0,
};

const VISUALS = {
  engineRollAngle: Math.PI / 6,
  engineRollSpeed: 8,
};

interface PodracerControllerProps {
  sphereRadius?: number;
  cableSegments?: number;
  position?: [number, number, number];
}

export default function PodracerController({
  sphereRadius = 1,
  cableSegments = 10,
  position = [0, 2, 0],
}: PodracerControllerProps) {
  const sphereRef = useRef<RapierRigidBody>(null);
  const meshGroupRef = useRef<Group>(null);
  const engineGroupRef = useRef<Group>(null);
  const leftEngineRef = useRef<Mesh>(null);
  const rightEngineRef = useRef<Mesh>(null);
  const orbitRef = useRef<OrbitControlsImpl>(null);
  const [, getKeys] = useKeyboardControls<Controls>();
  const { world } = useRapier();

  const heading = useRef(0);
  const currentRoll = useRef(0);
  const isUserOrbiting = useRef(false);
  const orbitEndTime = useRef(0);

  const leftCableStart = useMemo(() => LEFT_COCKPIT_CABLE_ATTACH.clone(), []);
  const leftCableEnd = useMemo(() => LEFT_ENGINE_CABLE_ATTACH.clone(), []);
  const rightCableStart = useMemo(() => RIGHT_COCKPIT_CABLE_ATTACH.clone(), []);
  const rightCableEnd = useMemo(() => RIGHT_ENGINE_CABLE_ATTACH.clone(), []);

  useFrame((state, delta) => {
    if (!sphereRef.current || !meshGroupRef.current) return;

    const sphere = sphereRef.current;
    const mesh = meshGroupRef.current;

    const pos = sphere.translation();
    const smoothing = 15;
    mesh.position.lerp(new Vector3(pos.x, pos.y, pos.z), smoothing * delta);

    const keys = getKeys();
    const forward = (keys.forward ? 1 : 0) - (keys.back ? 1 : 0);
    const turn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);

    heading.current -= turn * TUNING.turnSpeed * delta;

    const forwardDir = new Vector3(
      -Math.sin(heading.current),
      0,
      -Math.cos(heading.current)
    );
    const rightDir = new Vector3(
      -Math.cos(heading.current),
      0,
      Math.sin(heading.current)
    );

    const velocity = sphere.linvel();
    const speed = Math.sqrt(velocity.x ** 2 + velocity.z ** 2);

    if (forward !== 0 && speed < TUNING.maxSpeed) {
      const impulseVec = forwardDir.clone().multiplyScalar(forward * TUNING.acceleration * delta);
      sphere.applyImpulse(impulseVec, true);
    }

    const velVec = new Vector3(velocity.x, 0, velocity.z);
    const forwardSpeed = velVec.dot(forwardDir);
    const lateralSpeed = velVec.dot(rightDir);

    const forwardDragVec = forwardDir.clone().multiplyScalar(-forwardSpeed * TUNING.forwardDrag * delta);
    const lateralDragVec = rightDir.clone().multiplyScalar(-lateralSpeed * TUNING.lateralDrag * delta);
    sphere.applyImpulse({ x: forwardDragVec.x + lateralDragVec.x, y: 0, z: forwardDragVec.z + lateralDragVec.z }, true);

    mesh.rotation.y = heading.current;

    const targetRoll = -turn * VISUALS.engineRollAngle;
    currentRoll.current = MathUtils.lerp(currentRoll.current, targetRoll, VISUALS.engineRollSpeed * delta);
    if (engineGroupRef.current) {
      engineGroupRef.current.rotation.z = currentRoll.current;
    }

    const cosRoll = Math.cos(currentRoll.current);
    const sinRoll = Math.sin(currentRoll.current);
    leftCableEnd.set(
      LEFT_ENGINE_CABLE_ATTACH.x * cosRoll - LEFT_ENGINE_CABLE_ATTACH.y * sinRoll,
      LEFT_ENGINE_CABLE_ATTACH.x * sinRoll + LEFT_ENGINE_CABLE_ATTACH.y * cosRoll,
      LEFT_ENGINE_CABLE_ATTACH.z
    );
    rightCableEnd.set(
      RIGHT_ENGINE_CABLE_ATTACH.x * cosRoll - RIGHT_ENGINE_CABLE_ATTACH.y * sinRoll,
      RIGHT_ENGINE_CABLE_ATTACH.x * sinRoll + RIGHT_ENGINE_CABLE_ATTACH.y * cosRoll,
      RIGHT_ENGINE_CABLE_ATTACH.z
    );

    const rayOrigin = new Vector3(pos.x, pos.y, pos.z);
    const rayDirection = new Vector3(0, -1, 0);
    const rayLength = 1.5;
    const hit = world.castRay(
      { origin: rayOrigin, dir: rayDirection, pointAt: (t: number) => rayOrigin.clone().addScaledVector(rayDirection, t) },
      rayLength,
      true
    );
    const isGrounded = hit !== null;

    if (!isGrounded && forward !== 0) {
      const airImpulse = forwardDir.clone().multiplyScalar(forward * TUNING.acceleration * delta * TUNING.airControlMultiplier);
      sphere.applyImpulse({ x: airImpulse.x, y: airImpulse.y, z: airImpulse.z }, true);
    }

    const now = state.clock.elapsedTime;
    const shouldChase = !isUserOrbiting.current && (now - orbitEndTime.current) > CAMERA.returnDelay;

    if (shouldChase) {
      const behindDir = new Vector3(
        Math.sin(heading.current),
        0,
        Math.cos(heading.current)
      );
      const targetCamPos = new Vector3(
        pos.x + behindDir.x * CAMERA.chaseDistance,
        pos.y + CAMERA.chaseHeight,
        pos.z + behindDir.z * CAMERA.chaseDistance
      );
      state.camera.position.lerp(targetCamPos, CAMERA.chaseLerpSpeed * delta);
      state.camera.lookAt(pos.x, pos.y, pos.z);
    }

    if (orbitRef.current) {
      orbitRef.current.target.set(pos.x, pos.y, pos.z);
    }
  });

  return (
    <>
      <OrbitControls
        ref={orbitRef}
        enablePan={false}
        minDistance={10}
        maxDistance={50}
        maxPolarAngle={Math.PI / 2.2}
        minPolarAngle={0.3}
        onStart={() => { isUserOrbiting.current = true; }}
        onEnd={() => { 
          isUserOrbiting.current = false; 
          orbitEndTime.current = performance.now() / 1000;
        }}
      />

      <RigidBody
        ref={sphereRef}
        position={position}
        type="dynamic"
        colliders={false}
        restitution={0.2}
        friction={0.5}
        linearDamping={0.5}
        angularDamping={0.5}
        canSleep={false}
        ccd={true}
        mass={1}
      >
        <BallCollider args={[sphereRadius]} />
      </RigidBody>

      <group ref={meshGroupRef}>
        <group ref={engineGroupRef}>
          <mesh ref={leftEngineRef} position={[-1.5, 0, 0]} castShadow>
            <boxGeometry args={[2, 0.5, 4]} />
            <meshStandardMaterial color="orange" />
          </mesh>

          <mesh ref={rightEngineRef} position={[1.5, 0, 0]} castShadow>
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

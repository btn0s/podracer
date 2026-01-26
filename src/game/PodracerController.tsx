"use client";

import { RigidBody, BallCollider, useRapier } from "@react-three/rapier";
import { useRef, useEffect, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group } from "three";
import { Vector3 } from "three";
import { useInput } from "./hooks/useInput";
import { Cable } from "./components/Cable";

const LEFT_ENGINE_CABLE_ATTACH = new Vector3(-1.5, 0, 2);
const RIGHT_ENGINE_CABLE_ATTACH = new Vector3(1.5, 0, 2);
const COCKPIT_CABLE_ATTACH = new Vector3(0, 0, 3);

// Movement constants
const ACCELERATION = 15;
const TURN_SPEED = 3;
const MIN_SPEED_TO_TURN = 0.5;
const AIR_CONTROL_MULTIPLIER = 0.3;

// Camera constants
const CAMERA_OFFSET = new Vector3(-15, 8, 0); // Behind and above podracer
const CAMERA_LERP_FACTOR = 0.1; // Smooth following (0.1 = 10% per frame)

export default function PodracerController() {
  const sphereRef = useRef<RapierRigidBody>(null);
  const meshGroupRef = useRef<Group>(null);
  const input = useInput();
  const { world } = useRapier();
  const { camera } = useThree();

  const leftCableStart = useMemo(() => COCKPIT_CABLE_ATTACH.clone(), []);
  const leftCableEnd = useMemo(() => LEFT_ENGINE_CABLE_ATTACH.clone(), []);
  const rightCableStart = useMemo(() => COCKPIT_CABLE_ATTACH.clone(), []);
  const rightCableEnd = useMemo(() => RIGHT_ENGINE_CABLE_ATTACH.clone(), []);

  useEffect(() => {
    console.log("Input state:", input);
  }, [input]);

  useFrame((state, delta) => {
    if (!sphereRef.current || !meshGroupRef.current) return;

    const sphere = sphereRef.current;
    const mesh = meshGroupRef.current;

    // Sync mesh position to sphere
    const pos = sphere.translation();
    mesh.position.set(pos.x, pos.y, pos.z);

    // Get input
    const { forward, turn } = input;

    // Calculate forward direction from mesh rotation (not sphere)
    const forwardDir = new Vector3(0, 0, -1).applyQuaternion(mesh.quaternion);

    // Apply impulse for movement
    if (forward !== 0) {
      const impulse = forwardDir.clone().multiplyScalar(forward * ACCELERATION * delta);
      sphere.applyImpulse(impulse, true);

      // Apply torque for realistic rolling
      const torqueAxis = new Vector3(-forwardDir.z, 0, forwardDir.x);
      const torque = torqueAxis.multiplyScalar(forward * ACCELERATION * delta);
      sphere.applyTorqueImpulse(torque, true);
    }

    // Steering: rotate mesh on Y-axis (only when moving)
    const velocity = sphere.linvel();
    const speed = Math.sqrt(velocity.x ** 2 + velocity.z ** 2);

    if (speed > MIN_SPEED_TO_TURN && turn !== 0) {
      mesh.rotation.y += turn * TURN_SPEED * delta;
    }

    // Air detection via raycast
    const rayOrigin = new Vector3(pos.x, pos.y, pos.z);
    const rayDirection = new Vector3(0, -1, 0);
    const rayLength = 1.5;
    const hit = world.castRay(
      { origin: rayOrigin, dir: rayDirection, pointAt: (t: number) => rayOrigin.clone().addScaledVector(rayDirection, t) },
      rayLength,
      true
    );
    const isGrounded = hit !== null;

    // Reduce air control when airborne
    if (!isGrounded && forward !== 0) {
      const impulse = forwardDir.clone().multiplyScalar(forward * ACCELERATION * delta * AIR_CONTROL_MULTIPLIER);
      sphere.applyImpulse(impulse, true);
    }

    // Chase camera: follow podracer from behind and above
    const cameraOffset = CAMERA_OFFSET.clone().applyQuaternion(mesh.quaternion);
    const targetCameraPos = mesh.position.clone().add(cameraOffset);
    camera.position.lerp(targetCameraPos, CAMERA_LERP_FACTOR);
    camera.lookAt(mesh.position);
  });

  return (
    <>
      {/* Invisible physics sphere */}
      <RigidBody
        ref={sphereRef}
        position={[0, 1, 0]}
        type="dynamic"
        colliders={false}
        restitution={0.2}
        friction={1}
        linearDamping={0.5}
        angularDamping={0.5}
        canSleep={false}
        ccd={true}
      >
        <BallCollider args={[1]} />
      </RigidBody>

      {/* Visible mesh group */}
      <group ref={meshGroupRef}>
        {/* Left engine */}
        <mesh position={[-1.5, 0, 0]} castShadow>
          <boxGeometry args={[2, 0.5, 4]} />
          <meshStandardMaterial color="orange" />
        </mesh>

        {/* Right engine */}
        <mesh position={[1.5, 0, 0]} castShadow>
          <boxGeometry args={[2, 0.5, 4]} />
          <meshStandardMaterial color="orange" />
        </mesh>

        {/* Connection bar */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[3, 0.2, 0.2]} />
          <meshStandardMaterial color="gray" />
        </mesh>

        {/* Cockpit */}
        <mesh position={[0, 0, 4]} castShadow>
          <boxGeometry args={[1, 0.5, 2]} />
          <meshStandardMaterial color="blue" />
        </mesh>

        {/* Cables connecting cockpit to engines */}
        <Cable
          startPos={leftCableStart}
          endPos={leftCableEnd}
          segments={10}
          radius={0.025}
        />
        <Cable
          startPos={rightCableStart}
          endPos={rightCableEnd}
          segments={10}
          radius={0.025}
        />
      </group>
    </>
  );
}

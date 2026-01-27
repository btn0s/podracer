"use client";

import { RigidBody, BallCollider } from "@react-three/rapier";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { OrbitControls, useKeyboardControls } from "@react-three/drei";
import type { RapierRigidBody } from "@react-three/rapier";
import type { Group } from "three";
import { Vector3, MathUtils, PerspectiveCamera } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { Cable } from "./components/Cable";
import { ExhaustParticles } from "./components/ExhaustParticles";
import { Controls } from "./Scene";
import { useSpeedStore } from "./stores/speedStore";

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
  acceleration: 150,
  braking: 100,
  maxSpeed: 200,
  drag: 0.4,
  turnRateMax: 3.0,
  turnRateMin: 0.4,
  driftFactor: 0.92,
};

const CAMERA = {
  chaseDistance: 28,
  chaseDistanceMaxMultiplier: 1.08, // Pull back 8% at max speed
  chaseHeight: 10,
  positionSmoothing: 6,
  returnDelay: 0.8,
  // FOV settings
  restFOV: 60,
  maxSpeedFOV: 95,
  fovSmoothing: 4,
  // Camera shake settings
  shakeAmplitude: 0.04, // Max shake offset (subtle)
  shakeFrequency: 8, // Noise frequency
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
  const orbitRef = useRef<OrbitControlsImpl>(null);
  const [, getKeys] = useKeyboardControls<Controls>();
  const setSpeedRatio = useSpeedStore((state) => state.setSpeedRatio);

  const moveAngle = useRef(0);
  const currentRoll = useRef(0);
  const isUserOrbiting = useRef(false);
  const orbitEndTime = useRef(0);
  const clockElapsedRef = useRef(0);
  const cameraInitialized = useRef(false);
  const currentFOV = useRef(CAMERA.restFOV);

  const leftCableStart = useMemo(() => LEFT_COCKPIT_CABLE_ATTACH.clone(), []);
  const leftCableEnd = useMemo(() => LEFT_ENGINE_CABLE_ATTACH.clone(), []);
  const rightCableStart = useMemo(() => RIGHT_COCKPIT_CABLE_ATTACH.clone(), []);
  const rightCableEnd = useMemo(() => RIGHT_ENGINE_CABLE_ATTACH.clone(), []);

  const scratchVectors = useMemo(
    () => ({
      targetPos: new Vector3(),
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

    const vel = sphere.linvel();
    let speed = Math.sqrt(vel.x ** 2 + vel.z ** 2);
    const speedRatio = Math.min(speed / TUNING.maxSpeed, 1);
    setSpeedRatio(speedRatio);

    if (speed > 0.5) {
      moveAngle.current = Math.atan2(-vel.x, -vel.z);
    }

    const turnRate = MathUtils.lerp(TUNING.turnRateMax, TUNING.turnRateMin, speedRatio);
    moveAngle.current -= turn * turnRate * delta;

    if (forward > 0) {
      speed += TUNING.acceleration * delta * (1 - speedRatio);
    } else if (forward < 0) {
      speed -= TUNING.braking * delta;
    }

    speed *= 1 - TUNING.drag * delta;
    speed = Math.max(0, Math.min(speed, TUNING.maxSpeed));

    const newVelX = -Math.sin(moveAngle.current) * speed;
    const newVelZ = -Math.cos(moveAngle.current) * speed;
    sphere.setLinvel({ x: newVelX, y: vel.y, z: newVelZ }, true);

    let angleDiff = moveAngle.current - mesh.rotation.y;
    while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
    while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
    mesh.rotation.y += angleDiff * TUNING.driftFactor;
    
    const sinH = Math.sin(mesh.rotation.y);
    const cosH = Math.cos(mesh.rotation.y);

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

    const now = state.clock.elapsedTime;
    const shouldChase =
      !isUserOrbiting.current && now - orbitEndTime.current > CAMERA.returnDelay;

    if (shouldChase) {
      const distanceMultiplier = MathUtils.lerp(1, CAMERA.chaseDistanceMaxMultiplier, speedRatio);
      const dynamicDistance = CAMERA.chaseDistance * distanceMultiplier;
      
      v.behindDir.set(sinH, 0, cosH);
      v.targetCamPos.set(
        mesh.position.x + v.behindDir.x * dynamicDistance,
        HOVER_HEIGHT + CAMERA.chaseHeight,
        mesh.position.z + v.behindDir.z * dynamicDistance
      );
      const posFactor = 1 - Math.exp(-CAMERA.positionSmoothing * delta);
      state.camera.position.lerp(v.targetCamPos, posFactor);
      
      const shakeIntensity = speedRatio * speedRatio * CAMERA.shakeAmplitude;
      if (shakeIntensity > 0.001) {
        const shakeX = simplex2D(now * CAMERA.shakeFrequency, 0) * shakeIntensity;
        const shakeY = simplex2D(0, now * CAMERA.shakeFrequency) * shakeIntensity;
        state.camera.position.x += shakeX;
        state.camera.position.y += shakeY;
      }
      
      state.camera.lookAt(mesh.position);
    }
    
    const targetFOV = MathUtils.lerp(CAMERA.restFOV, CAMERA.maxSpeedFOV, speedRatio);
    const fovFactor = 1 - Math.exp(-CAMERA.fovSmoothing * delta);
    currentFOV.current = MathUtils.lerp(currentFOV.current, targetFOV, fovFactor);
    if (state.camera instanceof PerspectiveCamera) {
      state.camera.fov = currentFOV.current;
      state.camera.updateProjectionMatrix();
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

        <group ref={cockpitRef} position={[0, VISUALS.cockpitRestHeight, 4]}>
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

        <ExhaustParticles />
      </group>
    </>
  );
}

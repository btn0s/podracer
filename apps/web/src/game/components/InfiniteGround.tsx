"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { CuboidCollider, RigidBody } from "@react-three/rapier";
import type { RapierRigidBody } from "@react-three/rapier";
import type { InstancedMesh } from "three";
import { Object3D, ShaderMaterial, Color } from "three";

const CHUNK_SIZE = 200;
const RENDER_DISTANCE = 3;
const CHUNK_HALF = CHUNK_SIZE / 2;
const COLLIDER_SIZE = 2000;

interface ChunkKey {
  x: number;
  z: number;
}

function getChunkCoord(worldPos: number): number {
  return Math.floor((worldPos + CHUNK_HALF) / CHUNK_SIZE);
}

function generateChunksAround(centerX: number, centerZ: number): ChunkKey[] {
  const result: ChunkKey[] = [];
  for (let dx = -RENDER_DISTANCE; dx <= RENDER_DISTANCE; dx++) {
    for (let dz = -RENDER_DISTANCE; dz <= RENDER_DISTANCE; dz++) {
      result.push({ x: centerX + dx, z: centerZ + dz });
    }
  }
  return result;
}

const gridVertexShader = `
  varying vec2 vWorldPos;
  void main() {
    vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const gridFragmentShader = `
  varying vec2 vWorldPos;
  uniform vec3 baseColor;
  uniform vec3 lineColor;
  uniform vec3 sectionColor;
  uniform float cellSize;
  uniform float sectionSize;
  uniform float lineWidth;
  uniform float sectionLineWidth;

  void main() {
    vec2 coord = vWorldPos;
    
    vec2 grid = abs(fract(coord / cellSize - 0.5) - 0.5) * cellSize;
    float line = min(grid.x, grid.y);
    float cellLine = 1.0 - smoothstep(0.0, lineWidth, line);
    
    vec2 sectionGrid = abs(fract(coord / sectionSize - 0.5) - 0.5) * sectionSize;
    float sectionLine = min(sectionGrid.x, sectionGrid.y);
    float section = 1.0 - smoothstep(0.0, sectionLineWidth, sectionLine);
    
    vec3 color = baseColor;
    color = mix(color, lineColor, cellLine * 0.3);
    color = mix(color, sectionColor, section * 0.5);
    
    gl_FragColor = vec4(color, 1.0);
  }
`;

interface InfiniteGroundProps {
  playerRef: React.RefObject<{ translation(): { x: number; y: number; z: number } } | null>;
}

export function InfiniteGround({ playerRef }: InfiniteGroundProps) {
  const instancedRef = useRef<InstancedMesh>(null);
  const groundBodyRef = useRef<RapierRigidBody>(null);
  const colliderPosRef = useRef({ x: 0, z: 0 });
  const [chunks, setChunks] = useState<ChunkKey[]>(() => generateChunksAround(0, 0));
  const lastChunkX = useRef<number>(0);
  const lastChunkZ = useRef<number>(0);

  const dummy = useMemo(() => new Object3D(), []);
  const maxChunks = (RENDER_DISTANCE * 2 + 1) ** 2;

  const gridMaterial = useMemo(() => {
    return new ShaderMaterial({
      vertexShader: gridVertexShader,
      fragmentShader: gridFragmentShader,
      uniforms: {
        baseColor: { value: new Color("#e5e5e5") },
        lineColor: { value: new Color("#6f6f6f") },
        sectionColor: { value: new Color("#9d4b4b") },
        cellSize: { value: 2.0 },
        sectionSize: { value: 10.0 },
        lineWidth: { value: 0.08 },
        sectionLineWidth: { value: 0.15 },
      },
    });
  }, []);

  useEffect(() => {
    return () => {
      gridMaterial.dispose();
    };
  }, [gridMaterial]);

  useFrame(() => {
    if (!playerRef.current) return;

    const pos = playerRef.current.translation();
    const chunkX = getChunkCoord(pos.x);
    const chunkZ = getChunkCoord(pos.z);

    const snappedX = Math.floor(pos.x / COLLIDER_SIZE) * COLLIDER_SIZE;
    const snappedZ = Math.floor(pos.z / COLLIDER_SIZE) * COLLIDER_SIZE;
    
    if (snappedX !== colliderPosRef.current.x || snappedZ !== colliderPosRef.current.z) {
      colliderPosRef.current = { x: snappedX, z: snappedZ };
      if (groundBodyRef.current) {
        groundBodyRef.current.setTranslation({ x: snappedX, y: -0.25, z: snappedZ }, true);
      }
    }

    if (chunkX === lastChunkX.current && chunkZ === lastChunkZ.current) return;

    lastChunkX.current = chunkX;
    lastChunkZ.current = chunkZ;
    setChunks(generateChunksAround(chunkX, chunkZ));
  });

  useEffect(() => {
    if (!instancedRef.current) return;

    chunks.forEach((chunk: ChunkKey, i: number) => {
      dummy.position.set(chunk.x * CHUNK_SIZE, 0, chunk.z * CHUNK_SIZE);
      dummy.rotation.x = -Math.PI / 2;
      dummy.updateMatrix();
      instancedRef.current!.setMatrixAt(i, dummy.matrix);
    });

    for (let i = chunks.length; i < maxChunks; i++) {
      dummy.position.set(0, -10000, 0);
      dummy.rotation.x = -Math.PI / 2;
      dummy.updateMatrix();
      instancedRef.current!.setMatrixAt(i, dummy.matrix);
    }

    instancedRef.current.instanceMatrix.needsUpdate = true;
  }, [chunks, dummy, maxChunks]);

  return (
    <>
      <instancedMesh
        ref={instancedRef}
        args={[undefined, undefined, maxChunks]}
        material={gridMaterial}
        receiveShadow
        frustumCulled={false}
      >
        <planeGeometry args={[CHUNK_SIZE, CHUNK_SIZE]} />
      </instancedMesh>

      <RigidBody
        ref={groundBodyRef}
        type="fixed"
        position={[0, -0.25, 0]}
        colliders={false}
      >
        <CuboidCollider args={[COLLIDER_SIZE, 0.25, COLLIDER_SIZE]} />
      </RigidBody>
    </>
  );
}

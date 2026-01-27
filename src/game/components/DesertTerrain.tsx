"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { RigidBody, CuboidCollider, CylinderCollider, ConeCollider } from "@react-three/rapier";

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
  if (t0 >= 0) { t0 *= t0; n0 = t0 * t0 * grad(hash(i + j * 57), x0, y0); }
  let t1 = 0.5 - x1 * x1 - y1 * y1;
  if (t1 >= 0) { t1 *= t1; n1 = t1 * t1 * grad(hash((i + i1) + (j + j1) * 57), x1, y1); }
  let t2 = 0.5 - x2 * x2 - y2 * y2;
  if (t2 >= 0) { t2 *= t2; n2 = t2 * t2 * grad(hash((i + 1) + (j + 1) * 57), x2, y2); }
  return 70 * (n0 + n1 + n2);
}

interface TerrainObjectProps {
  position: [number, number, number];
  scale: [number, number, number];
  seed: number;
  color?: string;
  hasCollider?: boolean;
}

function BigMountain({ position, scale, seed, color = "#6B5344", hasCollider = true }: TerrainObjectProps) {
  const geometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(1, 1, 8, 4);
    const posAttr = geo.attributes.position;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      if (arr[i + 1] < 0.45) {
        const noise = simplex2D(arr[i] * 2 + seed, arr[i + 2] * 2 + seed) * 0.25;
        arr[i] += noise;
        arr[i + 2] += noise;
      }
    }
    geo.translate(0, 0.5, 0);
    geo.computeVertexNormals();
    return geo;
  }, [seed]);

  if (!hasCollider) {
    return (
      <mesh position={position} scale={scale} geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.95} flatShading />
      </mesh>
    );
  }

  return (
    <RigidBody type="fixed" position={position} colliders={false}>
      <ConeCollider args={[scale[1] * 0.5, scale[0] * 0.4]} position={[0, scale[1] * 0.5, 0]} />
      <mesh geometry={geometry} scale={scale} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.95} flatShading />
      </mesh>
    </RigidBody>
  );
}

function Mesa({ position, scale, seed, hasCollider = true }: Omit<TerrainObjectProps, 'color'>) {
  const geometry = useMemo(() => {
    const geo = new THREE.CylinderGeometry(0.7, 1, 1, 6, 2);
    const posAttr = geo.attributes.position;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      const noise = simplex2D(arr[i] * 3 + seed, arr[i + 2] * 3 + seed) * 0.15;
      arr[i] += noise;
      arr[i + 2] += noise;
    }
    geo.translate(0, 0.5, 0);
    geo.computeVertexNormals();
    return geo;
  }, [seed]);

  if (!hasCollider) {
    return (
      <mesh position={position} scale={scale} geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color="#A0522D" roughness={0.9} flatShading />
      </mesh>
    );
  }

  return (
    <RigidBody type="fixed" position={position} colliders={false}>
      <CylinderCollider args={[scale[1] * 0.5, scale[0] * 0.4]} position={[0, scale[1] * 0.5, 0]} />
      <mesh geometry={geometry} scale={scale} castShadow receiveShadow>
        <meshStandardMaterial color="#A0522D" roughness={0.9} flatShading />
      </mesh>
    </RigidBody>
  );
}

interface SimpleTerrainProps {
  position: [number, number, number];
  scale: number;
  seed: number;
  hasCollider?: boolean;
}

function RockSpire({ position, scale, seed, hasCollider = true }: SimpleTerrainProps) {
  const geometry = useMemo(() => {
    const geo = new THREE.ConeGeometry(0.3, 1, 5, 2);
    const posAttr = geo.attributes.position;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      const noise = simplex2D(arr[i] * 5 + seed, arr[i + 2] * 5 + seed) * 0.1;
      arr[i] += noise;
      arr[i + 2] += noise;
    }
    geo.translate(0, 0.5, 0);
    geo.computeVertexNormals();
    return geo;
  }, [seed]);

  const meshScale: [number, number, number] = [scale, scale * 2, scale];

  if (!hasCollider) {
    return (
      <mesh position={position} scale={meshScale} geometry={geometry} castShadow>
        <meshStandardMaterial color="#8B6914" roughness={0.95} flatShading />
      </mesh>
    );
  }

  return (
    <RigidBody type="fixed" position={position} colliders={false}>
      <ConeCollider args={[scale * 1.0, scale * 0.25]} position={[0, scale * 1.0, 0]} />
      <mesh geometry={geometry} scale={meshScale} castShadow>
        <meshStandardMaterial color="#8B6914" roughness={0.95} flatShading />
      </mesh>
    </RigidBody>
  );
}

function Boulder({ position, scale, seed, hasCollider = true }: SimpleTerrainProps) {
  const geometry = useMemo(() => {
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const posAttr = geo.attributes.position;
    const arr = posAttr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      const noise = simplex2D(arr[i] * 2 + seed, arr[i + 2] * 2 + seed) * 0.25;
      arr[i] += noise;
      arr[i + 1] += noise * 0.5;
      arr[i + 2] += noise;
    }
    geo.computeVertexNormals();
    return geo;
  }, [seed]);

  const colliderSize = scale * 1.2;

  if (!hasCollider) {
    return (
      <mesh position={position} scale={scale} geometry={geometry} castShadow>
        <meshStandardMaterial color="#7A6A4F" roughness={0.95} flatShading />
      </mesh>
    );
  }

  return (
    <RigidBody type="fixed" position={position} colliders={false}>
      <CuboidCollider args={[colliderSize, colliderSize, colliderSize]} position={[0, colliderSize * 0.5, 0]} />
      <mesh geometry={geometry} scale={scale} castShadow>
        <meshStandardMaterial color="#7A6A4F" roughness={0.95} flatShading />
      </mesh>
    </RigidBody>
  );
}

function DistantMountainRange() {
  return (
    <group>
      <BigMountain position={[-800, 0, -1200]} scale={[200, 300, 200]} seed={1} color="#6B5344" hasCollider={false} />
      <BigMountain position={[-400, 0, -1400]} scale={[250, 400, 250]} seed={2} color="#5D4A3C" hasCollider={false} />
      <BigMountain position={[0, 0, -1500]} scale={[300, 500, 300]} seed={3} color="#4A3C30" hasCollider={false} />
      <BigMountain position={[450, 0, -1350]} scale={[220, 380, 220]} seed={4} color="#5D4A3C" hasCollider={false} />
      <BigMountain position={[850, 0, -1100]} scale={[180, 280, 180]} seed={5} color="#6B5344" hasCollider={false} />
      
      <BigMountain position={[-1200, 0, -600]} scale={[180, 250, 180]} seed={6} color="#6B5344" hasCollider={false} />
      <BigMountain position={[-1300, 0, -200]} scale={[220, 320, 220]} seed={7} color="#5D4A3C" hasCollider={false} />
      <BigMountain position={[-1250, 0, 300]} scale={[200, 280, 200]} seed={8} color="#6B5344" hasCollider={false} />
      
      <BigMountain position={[1200, 0, -500]} scale={[190, 260, 190]} seed={9} color="#6B5344" hasCollider={false} />
      <BigMountain position={[1350, 0, 0]} scale={[230, 340, 230]} seed={10} color="#5D4A3C" hasCollider={false} />
      <BigMountain position={[1250, 0, 500]} scale={[170, 240, 170]} seed={11} color="#6B5344" hasCollider={false} />
    </group>
  );
}

function LandmarkFormations() {
  return (
    <group>
      <Mesa position={[0, 0, -300]} scale={[80, 80, 80]} seed={100} />
      <Boulder position={[-50, 0, -260]} scale={10} seed={101} />
      <Boulder position={[55, 0, -270]} scale={8} seed={102} />

      <RockSpire position={[-250, 0, 150]} scale={20} seed={200} />
      <RockSpire position={[-235, 0, 160]} scale={15} seed={201} />
      <RockSpire position={[-260, 0, 142]} scale={12} seed={202} />
      <Boulder position={[-225, 0, 145]} scale={5} seed={203} />

      <Mesa position={[280, 0, 100]} scale={[70, 70, 70]} seed={300} />
      <RockSpire position={[230, 0, 130]} scale={22} seed={301} />
      <Boulder position={[340, 0, 140]} scale={9} seed={302} />

      <BigMountain position={[500, 0, -400]} scale={[120, 180, 120]} seed={350} />
      <BigMountain position={[-450, 0, -350]} scale={[100, 150, 100]} seed={351} />

      <RockSpire position={[150, 0, -500]} scale={30} seed={400} />
      <RockSpire position={[180, 0, -490]} scale={22} seed={401} />
      <Boulder position={[120, 0, -480]} scale={6} seed={402} />

      <Mesa position={[-180, 0, -450]} scale={[60, 60, 60]} seed={500} />
      <Boulder position={[-140, 0, -470]} scale={5} seed={501} />
      <Boulder position={[-230, 0, -440]} scale={7} seed={502} />

      <BigMountain position={[-550, 0, 200]} scale={[90, 140, 90]} seed={550} />

      <RockSpire position={[400, 0, -200]} scale={28} seed={600} />
      <RockSpire position={[380, 0, -185]} scale={18} seed={601} />

      <Mesa position={[-350, 0, -150]} scale={[70, 70, 70]} seed={700} />
      <RockSpire position={[-300, 0, -160]} scale={15} seed={701} />

      <BigMountain position={[600, 0, 300]} scale={[110, 160, 110]} seed={750} />

      <RockSpire position={[0, 0, 400]} scale={35} seed={800} />
      <RockSpire position={[30, 0, 420]} scale={25} seed={801} />
      <RockSpire position={[-25, 0, 390]} scale={18} seed={802} />
      <Boulder position={[50, 0, 375]} scale={10} seed={803} />
      <Boulder position={[-45, 0, 430]} scale={8} seed={804} />
    </group>
  );
}

function ScatteredDebris() {
  const boulders = useMemo(() => {
    const positions: [number, number, number][] = [
      [-80, 0, -100], [120, 0, -80], [-60, 0, 50], [90, 0, 120],
      [-150, 0, -200], [200, 0, -150], [-100, 0, 200], [180, 0, 250],
      [50, 0, -400], [-120, 0, -350], [300, 0, 50], [-280, 0, -50],
    ];
    return positions.map((pos, i) => ({ position: pos, scale: 3 + Math.random() * 5, seed: 900 + i }));
  }, []);

  return (
    <group>
      {boulders.map((b, i) => (
        <Boulder key={i} position={b.position} scale={b.scale} seed={b.seed} />
      ))}
    </group>
  );
}

export function DesertTerrain() {
  return (
    <group>
      <DistantMountainRange />
      <LandmarkFormations />
      <ScatteredDebris />
    </group>
  );
}

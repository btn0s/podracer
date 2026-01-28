import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";

const DEFAULT_GRAVITY = new Vector3(0, -9.8, 0);
const MAX_DELTA = 0.033;
const INITIAL_SAG_MULTIPLIER = 0.15;

interface VerletPoint {
  position: Vector3;
  oldPosition: Vector3;
  locked: boolean;
}

interface UseVerletCableOptions {
  segments?: number;
  damping?: number;
  gravity?: Vector3;
  constraintIterations?: number;
}

export function useVerletCable(
  startRef: React.RefObject<Vector3>,
  endRef: React.RefObject<Vector3>,
  options: UseVerletCableOptions = {}
) {
  const {
    segments = 10,
    damping = 0.98,
    gravity = DEFAULT_GRAVITY,
    constraintIterations = 3,
  } = options;

  const pointsRef = useRef<VerletPoint[]>([]);
  const initializedRef = useRef(false);
  const restLengthRef = useRef(0);
  const outputPositions = useRef<Vector3[]>([]);

  const scratch = useMemo(
    () => ({
      velocity: new Vector3(),
      gravityScaled: new Vector3(),
      diff: new Vector3(),
      offset: new Vector3(),
    }),
    []
  );

  const initializePoints = (start: Vector3, end: Vector3) => {
    const points: VerletPoint[] = [];
    const totalLength = start.distanceTo(end);
    restLengthRef.current = totalLength / segments;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const position = new Vector3().lerpVectors(start, end, t);
      const sagAmount = Math.sin(t * Math.PI) * INITIAL_SAG_MULTIPLIER;
      position.y -= sagAmount;

      points.push({
        position: position.clone(),
        oldPosition: position.clone(),
        locked: i === 0 || i === segments,
      });
    }

    pointsRef.current = points;
    outputPositions.current = points.map((p) => p.position.clone());
    initializedRef.current = true;
  };

  useFrame((_, delta) => {
    const start = startRef.current;
    const end = endRef.current;

    if (!start || !end) return;

    if (!initializedRef.current) {
      initializePoints(start, end);
      return;
    }

    const points = pointsRef.current;
    const restLength = restLengthRef.current;
    const dt = Math.min(delta, MAX_DELTA);
    const s = scratch;

    points[0].position.copy(start);
    points[0].oldPosition.copy(start);
    points[segments].position.copy(end);
    points[segments].oldPosition.copy(end);

    for (let i = 1; i < segments; i++) {
      const point = points[i];
      if (point.locked) continue;

      s.velocity.subVectors(point.position, point.oldPosition);
      point.oldPosition.copy(point.position);

      point.position.addScaledVector(s.velocity, damping);
      s.gravityScaled.copy(gravity).multiplyScalar(dt * dt);
      point.position.add(s.gravityScaled);
    }

    for (let iteration = 0; iteration < constraintIterations; iteration++) {
      for (let i = 0; i < segments; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];

        s.diff.subVectors(p2.position, p1.position);
        const distance = s.diff.length();

        if (distance === 0) continue;

        const correction = (distance - restLength) / distance;
        s.offset.copy(s.diff).multiplyScalar(correction * 0.5);

        if (!p1.locked && !p2.locked) {
          p1.position.add(s.offset);
          p2.position.sub(s.offset);
        } else if (!p1.locked) {
          s.offset.multiplyScalar(2);
          p1.position.add(s.offset);
        } else if (!p2.locked) {
          s.offset.multiplyScalar(2);
          p2.position.sub(s.offset);
        }
      }
    }

    for (let i = 0; i <= segments; i++) {
      outputPositions.current[i].copy(points[i].position);
    }
  });

  return outputPositions;
}

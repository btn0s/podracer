import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";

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

const DEFAULT_GRAVITY = new Vector3(0, -9.8, 0);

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

  // Output positions for rendering
  const outputPositions = useRef<Vector3[]>([]);

  // Initialize points when refs become available
  const initializePoints = (start: Vector3, end: Vector3) => {
    const points: VerletPoint[] = [];
    const totalLength = start.distanceTo(end);
    restLengthRef.current = totalLength / segments;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const position = new Vector3().lerpVectors(start, end, t);
      // Add slight sag to initial positions for natural look
      const sagAmount = Math.sin(t * Math.PI) * 0.15;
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

    // Initialize on first valid frame
    if (!initializedRef.current) {
      initializePoints(start, end);
      return;
    }

    const points = pointsRef.current;
    const restLength = restLengthRef.current;

    // Clamp delta to prevent instability
    const dt = Math.min(delta, 0.033);

    // Update anchor points (first and last)
    points[0].position.copy(start);
    points[0].oldPosition.copy(start);
    points[segments].position.copy(end);
    points[segments].oldPosition.copy(end);

    // Verlet integration for middle points
    for (let i = 1; i < segments; i++) {
      const point = points[i];
      if (point.locked) continue;

      // Calculate velocity from position difference
      const velocity = point.position.clone().sub(point.oldPosition);

      // Store current position
      point.oldPosition.copy(point.position);

      // Apply verlet: newPos = pos + velocity * damping + gravity * dt²
      point.position.add(velocity.multiplyScalar(damping));
      point.position.add(gravity.clone().multiplyScalar(dt * dt));
    }

    // Constraint satisfaction - enforce segment lengths
    for (let iteration = 0; iteration < constraintIterations; iteration++) {
      for (let i = 0; i < segments; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];

        const diff = p2.position.clone().sub(p1.position);
        const distance = diff.length();

        if (distance === 0) continue;

        const correction = (distance - restLength) / distance;
        const offset = diff.multiplyScalar(correction * 0.5);

        // Apply correction based on locked status
        if (!p1.locked && !p2.locked) {
          p1.position.add(offset);
          p2.position.sub(offset);
        } else if (!p1.locked) {
          p1.position.add(offset.multiplyScalar(2));
        } else if (!p2.locked) {
          p2.position.sub(offset.multiplyScalar(2));
        }
      }
    }

    // Update output positions
    for (let i = 0; i <= segments; i++) {
      outputPositions.current[i].copy(points[i].position);
    }
  });

  return outputPositions;
}

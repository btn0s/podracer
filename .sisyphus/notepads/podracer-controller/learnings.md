# Learnings - Podracer Controller

## [2026-01-26] Initial Setup (Tasks 0-3)

### Physics Pattern Established
- **Invisible sphere handles ALL physics**: BallCollider with dynamic RigidBody
- **Visible mesh follows sphere**: `useFrame` syncs position via `sphereRef.current.translation()`
- **Decoupled rotation**: Mesh group rotates independently for steering, sphere follows via impulses

### Physics Configuration (Task 2)
```typescript
restitution={0.2}      // Low bounce
friction={1}           // Good grip  
linearDamping={0.5}    // Air resistance (creates natural speed limit)
angularDamping={0.5}   // Rotational resistance
canSleep={false}       // Always active
ccd={true}             // Prevent tunneling at high speed
```

### Placeholder Geometry (Task 3)
- Left engine: orange box at (-1.5, 0, 0), size (2×0.5×4)
- Right engine: orange box at (1.5, 0, 0), size (2×0.5×4)
- Connection bar: gray thin box at (0, 0, 0), size (3×0.2×0.2)
- Cockpit: blue box at (0, 0, 4), size (1×0.5×2)

### Key Conventions
- Sphere radius: 1 unit
- Ground plane: 500×500 units, light gray (#e5e5e5)
- Position sync: Read `translation()`, write to mesh group position
- No direct velocity setting - impulse-based movement only

## [2026-01-26] Task 4: Input System Hook

### Implementation Details
- **File**: `src/game/hooks/useInput.ts`
- **Keyboard Priority**: W/A/S/D and Arrow keys tracked via keydown/keyup events
- **Gamepad Support**: First connected gamepad, left stick (axes[0]=turn, axes[1]=forward)
- **Deadzone**: 0.15 applied to gamepad axes with proper scaling to remove deadzone gap
- **Normalization**: All values clamped to -1..1 range
- **State Management**: React useState for input state, useRef for key tracking and RAF ID
- **Polling**: requestAnimationFrame for continuous gamepad polling (60fps)
- **Priority Logic**: Keyboard input takes precedence over gamepad when keys are pressed

### Key Implementation Patterns
```typescript
// Deadzone scaling formula
sign * ((absValue - DEADZONE) / (1 - DEADZONE))

// Keyboard tracking via ref (avoids re-renders)
keysPressed.current[key.toLowerCase()] = true/false

// Gamepad axis mapping
axes[0] = X (turn), axes[1] = Y (forward, inverted)

// Priority: keyboard > gamepad
const forward = keyboardInput.forward !== 0 ? keyboardInput.forward : gamepadInput.forward
```

### Gotchas Discovered
1. **Gamepad Y-axis is inverted**: Negative values = forward motion, must negate
2. **Deadzone scaling**: Simple threshold isn't enough - must scale remaining range to 0..1
3. **Event listener cleanup**: Must cancel RAF and remove listeners on unmount
4. **Key tracking via ref**: Using ref instead of state prevents unnecessary re-renders
5. **Gamepad connection events**: Fire but don't affect polling - RAF handles connect/disconnect gracefully

### Testing Notes
- Console logs input state on every change
- W/ArrowUp → forward=1
- S/ArrowDown → forward=-1
- A/ArrowLeft → turn=-1
- D/ArrowRight → turn=1
- W+D → forward=1, turn=1 (both active)
- Gamepad stick movement triggers updates via RAF polling

## [2026-01-26] Task 6: Visual Cable System

### Implementation Details
- **Files Created**:
  - `src/game/hooks/useVerletCable.ts` - Verlet integration physics hook
  - `src/game/components/Cable.tsx` - Visual cable component

### Verlet Integration Approach
- 10 segments per cable (configurable)
- First and last points locked to attachment positions
- Middle points simulated via verlet: `newPos = pos + velocity * damping + gravity * dt²`
- Constraint satisfaction: 3 iterations per frame to enforce segment lengths
- Delta clamped to 0.033s max to prevent instability at low framerates

### Cable Attachment Points (local to mesh group)
- Cockpit attachment: (0, 0, 3) - back of cockpit
- Left engine attachment: (-1.5, 0, 2) - front of left engine
- Right engine attachment: (1.5, 0, 2) - front of right engine

### Rendering Pipeline
1. `useVerletCable` hook runs physics simulation in `useFrame`
2. Returns array of Vector3 positions
3. `Cable` component creates `CatmullRomCurve3` from positions
4. `TubeGeometry` generated from curve (segments*4 tubular segments, radius 0.025)
5. Geometry disposed and recreated each frame (necessary for dynamic curves)

### Key Implementation Patterns
```typescript
// Verlet integration formula
const velocity = point.position.clone().sub(point.oldPosition);
point.oldPosition.copy(point.position);
point.position.add(velocity.multiplyScalar(damping));
point.position.add(gravity.clone().multiplyScalar(dt * dt));

// Constraint satisfaction (enforce segment lengths)
const diff = (distance - restLength) / distance;
const offset = delta.multiplyScalar(diff * 0.5);
// Apply offset to both points (or double to one if other is locked)
```

### Gotchas Discovered
1. **Geometry recreation**: TubeGeometry must be recreated each frame - can't update existing
2. **Initial sag**: Added slight downward offset to initial positions for natural look
3. **Ref pattern**: Using `useRef<Vector3>` for start/end positions to avoid hook dependency issues
4. **Delta clamping**: Essential to prevent physics explosion at low framerates
5. **Constraint iterations**: 3 iterations provides good stability without performance hit

### Performance Notes
- Geometry disposal happens every frame - acceptable for 2 cables
- Could optimize with BufferGeometry updates if more cables needed
- No visible jitter at 60fps

## [2026-01-26] Task 5: Movement & Steering

### Implementation Details
- **File**: `src/game/PodracerController.tsx`
- **Movement Constants**:
  - `ACCELERATION = 15` - Impulse magnitude for forward/backward movement
  - `TURN_SPEED = 3` - Rotation speed for steering (radians/second)
  - `MIN_SPEED_TO_TURN = 0.5` - Speed threshold to enable steering (prevents spinning in place)
  - `AIR_CONTROL_MULTIPLIER = 0.3` - Reduced control when airborne

### Impulse Calculation Approach
```typescript
// Forward direction from mesh rotation (not sphere)
const forwardDir = new Vector3(0, 0, -1).applyQuaternion(mesh.quaternion);

// Linear impulse: direction × input × acceleration × delta
const impulse = forwardDir.clone().multiplyScalar(forward * ACCELERATION * delta);
sphere.applyImpulse(impulse, true);
```

### Torque Formula for Rolling
```typescript
// Perpendicular axis to forward direction (cross product approximation)
const torqueAxis = new Vector3(-forwardDir.z, 0, forwardDir.x);
const torque = torqueAxis.multiplyScalar(forward * ACCELERATION * delta);
sphere.applyTorqueImpulse(torque, true);
```
- Torque axis is perpendicular to forward direction in XZ plane
- Creates realistic rolling motion as sphere moves

### Steering Implementation
- Rotates mesh group on Y-axis: `mesh.rotation.y += turn * TURN_SPEED * delta`
- Only steers when `speed > MIN_SPEED_TO_TURN` (prevents uncontrolled spinning)
- Speed calculated from horizontal velocity: `Math.sqrt(velocity.x² + velocity.z²)`

### Air Detection via Raycast
```typescript
const hit = world.castRay(
  { origin: rayOrigin, dir: rayDirection, pointAt: (t) => ... },
  rayLength,
  true
);
const isGrounded = hit !== null;
```
- Casts ray downward from sphere center, length 1.5 units
- Ray object requires `pointAt` method for Rapier compatibility
- When airborne, applies reduced impulse (0.3x) for limited air control

### Gotchas Discovered
1. **Ray object structure**: Rapier requires Ray with `origin`, `dir`, AND `pointAt` method
2. **Forward direction**: Must use mesh quaternion, not sphere (sphere rotates via impulses)
3. **Speed calculation**: Use horizontal velocity (X, Z) only, ignore Y for steering threshold
4. **Torque axis**: Perpendicular to forward in XZ plane creates rolling effect
5. **Air control**: Applied as additional impulse when airborne, not replacement

### Physics Behavior
- Sphere naturally decelerates via `linearDamping=0.5` (no manual speed clamping)
- Torque creates rolling animation synchronized with movement
- Steering only works when moving (prevents spinning in place)
- Air control reduced to 30% for gameplay feel (less control mid-air)

### Testing Notes
- W/ArrowUp → Accelerates forward with rolling animation
- S/ArrowDown → Decelerates/reverses
- A/ArrowLeft + movement → Turns left (only when moving)
- D/ArrowRight + movement → Turns right (only when moving)
- Jump/fall → Reduced steering control in air
- Gamepad analog stick provides smooth input scaling


## [2026-01-26] Task 7: Chase Camera

### Implementation Details
- **File**: `src/game/PodracerController.tsx`
- **Camera Offset**: `(-15, 8, 0)` - 15 units behind, 8 units above podracer
- **Lerp Factor**: `0.1` - Smooth following at 10% per frame
- **Hook**: `useThree()` to access camera from R3F state

### Camera Logic Pattern
```typescript
// Apply mesh rotation to offset (follows podracer turns)
const cameraOffset = CAMERA_OFFSET.clone().applyQuaternion(mesh.quaternion);

// Calculate target position in world space
const targetCameraPos = mesh.position.clone().add(cameraOffset);

// Smooth interpolation each frame
camera.position.lerp(targetCameraPos, CAMERA_LERP_FACTOR);

// Always look at podracer center
camera.lookAt(mesh.position);
```

### Key Implementation Patterns
1. **Quaternion Rotation**: `applyQuaternion()` rotates offset vector with mesh rotation
2. **Smooth Following**: `lerp()` provides frame-rate independent smoothing
3. **World Space Calculation**: Clone mesh position, add rotated offset
4. **Continuous LookAt**: Called every frame to track podracer

### Gotchas Discovered
1. **Offset must be cloned**: `CAMERA_OFFSET.clone()` prevents mutation of constant
2. **Quaternion application**: Must apply mesh quaternion to offset for rotation following
3. **Position cloning**: `mesh.position.clone()` prevents reference issues
4. **Lerp factor tuning**: 0.1 provides smooth follow without lag (tested at 60fps)

### Acceptance Criteria Met
✓ Camera positioned behind and above podracer (~15 units back, 8 units up)
✓ Camera follows podracer smoothly with lerp
✓ Camera rotation follows mesh rotation (via quaternion)
✓ No jerky movement (lerp smoothing)
✓ Works when stationary and moving
✓ Build passes with no TypeScript errors

### Performance Notes
- Camera update runs in main `useFrame` hook (no performance impact)
- No additional geometry or materials created
- Lerp factor of 0.1 provides responsive feel without oscillation


## [2026-01-26] Task 8: Polish & Component API

### Implementation Details
Created `PodracerControllerProps` interface with 5 configurable properties:
- `acceleration?: number` (default: 15) - Impulse magnitude for forward/backward movement
- `turnSpeed?: number` (default: 3) - Rotation speed for steering in radians/second
- `sphereRadius?: number` (default: 1) - Radius of the physics sphere collider
- `cableSegments?: number` (default: 10) - Number of segments per cable for visual detail
- `position?: [number, number, number]` (default: [0, 1, 0]) - Initial spawn position

### Default Values Chosen
All defaults match the original hardcoded constants from previous tasks:
- Acceleration: 15 (established in Task 5)
- Turn speed: 3 rad/s (established in Task 5)
- Sphere radius: 1 unit (established in Task 2)
- Cable segments: 10 (established in Task 6)
- Position: [0, 1, 0] (established in Task 2)

### Debug Code Removed
- Removed `useEffect` hook that logged input state on every change
- Removed `useEffect` import from React (no longer needed)
- All `console.log()` statements eliminated

### Component API Pattern
```typescript
// Default usage (all props optional)
<PodracerController />

// Custom acceleration
<PodracerController acceleration={20} />

// Multiple custom props
<PodracerController 
  acceleration={25}
  turnSpeed={4}
  position={[5, 2, 0]}
/>
```

### JSDoc Documentation
Added comprehensive JSDoc comments to props interface:
- Each property documented with purpose and default value
- Interface-level documentation explaining component configuration
- Clear guidance for developers using the component

### Build Verification
✓ Build passed with no TypeScript errors
✓ No compilation warnings
✓ Component is self-contained and reusable
✓ All props have sensible defaults (component works with no props)

### Key Implementation Patterns
```typescript
// Props with defaults via destructuring
export default function PodracerController({
  acceleration = 15,
  turnSpeed = 3,
  sphereRadius = 1,
  cableSegments = 10,
  position = [0, 1, 0],
}: PodracerControllerProps = {}) {
  // Use props instead of hardcoded constants
  // ...
}
```

### Acceptance Criteria Met
✓ Props interface created with TypeScript types
✓ Configurable values extracted: acceleration, turnSpeed, sphereRadius, cableSegments, position
✓ Default values provided for all props
✓ Debug code removed (console.logs and useEffect)
✓ Component is self-contained and reusable
✓ Build passes with no TypeScript errors
✓ JSDoc comments added to props interface

### Final Component API
The PodracerController is now a fully configurable, reusable component that:
- Works out-of-the-box with sensible defaults
- Allows customization of physics parameters (acceleration, turnSpeed, sphereRadius)
- Allows customization of visual parameters (cableSegments)
- Allows customization of spawn position
- Has zero debug code in production
- Is fully typed with TypeScript
- Is well-documented with JSDoc comments

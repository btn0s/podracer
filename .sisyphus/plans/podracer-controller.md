# R3F Podracer Controller

## Context

### Original Request
Create an R3F-based podracing controller for floating speeder vehicles with two engines and a cockpit connected via flexible cables (Star Wars Episode I style).

### Interview Summary
**Key Discussions**:
- Physics approach: User chose **rolling sphere** over raycast hover (simpler, ~100 lines vs 300+)
- Single invisible sphere for physics, visible meshes follow
- Cables are visual-only (verlet chain + spline rendering)
- Arcade-responsive feel with drag-based natural speed limit
- Limited air control when airborne

**Research Findings**:
- Marble Run Game pattern: BallCollider + applyImpulse + torque
- pmndrs/ecctrl: floating rigidbody concept (similar approach)
- Key tuning: linearDamping, angularDamping, friction, restitution
- Visual cables: CatmullRomCurve3 + TubeGeometry

### Metis Review
**Identified Gaps** (addressed):
- Speed limit approach: Drag-based natural limit
- Air control: Limited steering when airborne
- Ground boundaries: 500x500 plane, no walls
- Guardrails: No boost, drift, particles, sound, UI

---

## Work Objectives

### Core Objective
Build a reusable React Three Fiber podracer controller component using rolling sphere physics, with visual cable rendering and keyboard/gamepad input support.

### Concrete Deliverables
- `src/game/PodracerController.tsx` - Main controller component
- `src/game/hooks/useInput.ts` - Keyboard + gamepad input hook
- `src/game/hooks/useVerletCable.ts` - Visual cable simulation
- `src/game/Scene.tsx` - Test scene with ground plane
- `app/page.tsx` - Modified to render game scene

### Definition of Done
- [ ] Podracer responds to WASD/Arrow keys and gamepad
- [ ] Visible mesh follows invisible physics sphere
- [ ] Cables visually connect cockpit to engines
- [ ] Chase camera follows podracer smoothly
- [ ] Can drive around 500x500 plane without falling off
- [ ] Maintains 60fps on modern browser

### Must Have
- Rolling sphere physics with BallCollider
- Impulse-based movement (not velocity setting)
- Visual mesh decoupled from physics body
- Verlet cable visualization
- Keyboard + gamepad input
- Chase camera (Drei-based)

### Must NOT Have (Guardrails)
- Boost mechanic (V2 feature)
- Drifting physics (complicates model)
- Particle effects / exhaust (placeholder only)
- Sound system
- Damage/health system
- UI/HUD (no speedometer)
- Terrain features / obstacles (flat plane only)
- Input rebinding (hardcoded keys)
- Multiple podracer instances
- Physics-based cable collision

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: NO (fresh Next.js project)
- **User wants tests**: Manual QA only
- **Framework**: None (physics tuning is inherently visual)

### Manual QA Approach
Each TODO includes browser-based verification:
- Navigate to `http://localhost:3000`
- Test specific interactions
- Verify visual behavior
- Check console for errors

---

## Task Flow

```
0. Install Dependencies
       ↓
1. Basic Scene + Physics
       ↓
2. Rolling Sphere Body
       ↓
3. Visible Mesh Group
       ↓
4. Input System ──────────┐
       ↓                  │
5. Movement + Steering    │
       ↓                  │
6. Visual Cables ←────────┘ (parallel possible)
       ↓
7. Chase Camera
       ↓
8. Polish + Component API
```

## Parallelization

| Group | Tasks | Reason |
|-------|-------|--------|
| A | 4, 6 | Input and cables are independent of each other |

| Task | Depends On | Reason |
|------|------------|--------|
| 2 | 1 | Needs physics provider |
| 3 | 2 | Needs sphere to follow |
| 5 | 2, 4 | Needs physics body + input |
| 7 | 5 | Needs moving target |
| 8 | All | Integration step |

---

## TODOs

- [ ] 0. Install R3F Dependencies

  **What to do**:
  - Install three.js, React Three Fiber, Rapier, Drei
  - Install zustand for input state management
  - Verify packages install correctly

  **Must NOT do**:
  - Install cannon-es or other physics libraries
  - Install animation libraries (not needed for placeholder geometry)

  **Parallelizable**: NO (must be first)

  **References**:
  - `package.json` - Current dependencies (react 19.2.3, next 16.1.5)
  - Official docs: https://docs.pmnd.rs/react-three-fiber
  - Official docs: https://pmndrs.github.io/react-three-rapier/

  **Acceptance Criteria**:
  - [ ] Run: `pnpm add three @types/three @react-three/fiber @react-three/rapier @react-three/drei zustand`
  - [ ] Run: `pnpm dev` → No errors in terminal
  - [ ] Verify in package.json: all packages listed

  **Commit**: YES
  - Message: `feat(deps): add R3F, Rapier, Drei, and Zustand`
  - Files: `package.json`, `pnpm-lock.yaml`

---

- [ ] 1. Create Basic Scene with Physics Provider

  **What to do**:
  - Create `src/game/Scene.tsx` with Canvas + Physics provider
  - Create ground plane (500x500 units)
  - Add ambient + directional light
  - Modify `app/page.tsx` to render Scene
  - Remove existing UI component example

  **Must NOT do**:
  - Add obstacles or terrain features
  - Add debug UI or stats panel
  - Configure complex physics settings yet

  **Parallelizable**: NO (depends on 0)

  **References**:
  - `app/page.tsx` - Current entry point (shows ComponentExample)
  - Pattern: https://github.com/pmndrs/react-three-rapier demo setup
  - R3F Canvas: https://docs.pmnd.rs/react-three-fiber/api/canvas

  **Acceptance Criteria**:
  - [ ] Navigate to `http://localhost:3000`
  - [ ] See: Gray/white ground plane rendered
  - [ ] See: Basic lighting (not pitch black)
  - [ ] Console: No WebGL errors, no React errors

  **Commit**: YES
  - Message: `feat(game): add R3F scene with physics provider and ground plane`
  - Files: `src/game/Scene.tsx`, `app/page.tsx`

---

- [ ] 2. Create Rolling Sphere Physics Body

  **What to do**:
  - Create invisible RigidBody with BallCollider
  - Configure physics properties:
    ```typescript
    colliders="ball"
    restitution={0.2}      // Low bounce
    friction={1}           // Good grip  
    linearDamping={0.5}    // Air resistance (creates natural speed limit)
    angularDamping={0.5}   // Rotational resistance
    canSleep={false}       // Always active
    ccd={true}             // Prevent tunneling at high speed
    ```
  - Position sphere above ground (y=1)
  - Sphere radius ~1 unit
  - Add temporary visible wireframe for debugging

  **Must NOT do**:
  - Add visual mesh yet (next task)
  - Add movement controls yet
  - Use kinematic body type

  **Parallelizable**: NO (depends on 1)

  **References**:
  - Marble Run: https://github.com/Bhavesh6898/marble-run-game/blob/main/src/Player.jsx
  - Rapier BallCollider: https://pmndrs.github.io/react-three-rapier/

  **Acceptance Criteria**:
  - [ ] Navigate to `http://localhost:3000`
  - [ ] See: Wireframe sphere sitting on ground plane
  - [ ] Verify: Sphere stays in place (not falling through ground)
  - [ ] Console: No physics errors

  **Commit**: YES
  - Message: `feat(physics): add rolling sphere rigid body with BallCollider`
  - Files: `src/game/PodracerController.tsx`

---

- [ ] 3. Create Visible Mesh Group Following Sphere

  **What to do**:
  - Create placeholder geometry:
    - Engine left: Box (2x0.5x4) positioned at (-1.5, 0, 0)
    - Engine right: Box (2x0.5x4) positioned at (1.5, 0, 0)
    - Cockpit: Box (1x0.5x2) positioned at (0, 0, 4) (behind engines)
    - Connection bar: Thin box between engines
  - Create mesh group that follows sphere position
  - Use `useFrame` to sync position each frame
  - Mesh group rotates independently of sphere
  - Remove debug wireframe from sphere

  **Must NOT do**:
  - Add detailed models (placeholder geometry only)
  - Add separate physics bodies for engines/cockpit
  - Add cables yet (separate task)

  **Parallelizable**: NO (depends on 2)

  **References**:
  - Sphere car pattern: Mesh follows ball position
  - useFrame: https://docs.pmnd.rs/react-three-fiber/api/hooks#useframe

  **Acceptance Criteria**:
  - [ ] Navigate to `http://localhost:3000`
  - [ ] See: Placeholder podracer shape (two boxes + cockpit)
  - [ ] Verify: Meshes positioned correctly relative to each other
  - [ ] Verify: Invisible sphere physics (can add gravity kick to test)

  **Commit**: YES
  - Message: `feat(visual): add placeholder podracer mesh following physics sphere`
  - Files: `src/game/PodracerController.tsx`

---

- [ ] 4. Create Input System Hook

  **What to do**:
  - Create `src/game/hooks/useInput.ts`
  - Track keyboard state: W/ArrowUp, S/ArrowDown, A/ArrowLeft, D/ArrowRight
  - Track gamepad state: Left stick X/Y
  - Normalize to -1 to 1 range
  - Apply deadzone (0.15) to gamepad
  - Return: `{ forward, turn }` values (-1 to 1)
  - Use zustand for state management
  - Handle controller connect/disconnect gracefully

  **Must NOT do**:
  - Add action buttons (jump, boost) - not in scope
  - Add input rebinding
  - Add multiple gamepad support (use first detected)

  **Parallelizable**: YES (with task 6)

  **References**:
  - Keyboard pattern: https://github.com/pmndrs/drei#keyboardcontrols
  - Gamepad API: https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API

  **Acceptance Criteria**:
  - [ ] Open browser console
  - [ ] Press W key → `forward` logs as ~1
  - [ ] Press S key → `forward` logs as ~-1
  - [ ] Press A key → `turn` logs as ~-1
  - [ ] Press D key → `turn` logs as ~1
  - [ ] Connect gamepad → reads stick input (if available)

  **Commit**: YES
  - Message: `feat(input): add keyboard and gamepad input hook`
  - Files: `src/game/hooks/useInput.ts`

---

- [ ] 5. Implement Movement and Steering

  **What to do**:
  - In `useFrame`, read input values
  - Calculate forward direction from mesh rotation (not sphere)
  - Apply impulse to sphere in forward direction: `sphere.applyImpulse(forward * power * delta)`
  - Apply torque for realistic rolling: `sphere.applyTorqueImpulse(torque)`
  - Steering: Rotate mesh group on Y axis based on turn input
  - Only steer when moving (speed > threshold)
  - Implement air detection (raycast down)
  - Reduce impulse power when airborne (limited air control)

  **Must NOT do**:
  - Set velocity directly (use impulse for arcade feel)
  - Add boost or drift mechanics
  - Clamp speed (let damping handle naturally)

  **Parallelizable**: NO (depends on 2, 4)

  **References**:
  - Marble Run movement: applyImpulse + applyTorqueImpulse pattern
  - ecctrl: applyImpulseAtPoint for force application
  - Air detection: useRapier raycast

  **Acceptance Criteria**:
  - [ ] Press W → Podracer accelerates forward
  - [ ] Press S → Podracer slows/reverses
  - [ ] Press A/D → Podracer turns (only when moving)
  - [ ] Release all keys → Podracer coasts to stop (damping)
  - [ ] Top speed feels "natural" (drag-limited, not clamped)
  - [ ] Gamepad: Same behavior with analog smoothness

  **Commit**: YES
  - Message: `feat(movement): implement impulse-based movement and steering`
  - Files: `src/game/PodracerController.tsx`

---

- [ ] 6. Create Visual Cable System

  **What to do**:
  - Create `src/game/hooks/useVerletCable.ts`
  - Implement verlet integration for cable points:
    ```typescript
    newPos = pos + (pos - oldPos) * damping + gravity * dt^2
    ```
  - Constraint satisfaction: enforce segment lengths
  - 8-10 segments per cable
  - First point: cockpit attachment (world position)
  - Last point: engine attachment (world position)
  - Middle points: simulated via verlet
  - Create cable mesh component:
    - Use CatmullRomCurve3 from points
    - Use TubeGeometry (radius ~0.02)
    - Orange/metallic material
  - Two cables: cockpit-left-engine, cockpit-right-engine

  **Must NOT do**:
  - Physics-based cables (visual only)
  - Cable collision with world
  - Complex cable materials or textures

  **Parallelizable**: YES (with task 4)

  **References**:
  - Verlet tutorial: https://habrador.com/tutorials/rope/
  - Three.js CatmullRomCurve3: https://threejs.org/docs/#api/en/extras/curves/CatmullRomCurve3
  - Three.js TubeGeometry: https://threejs.org/docs/#api/en/geometries/TubeGeometry

  **Acceptance Criteria**:
  - [ ] See: Two cables connecting cockpit to engines
  - [ ] Cables have slight sag when stationary
  - [ ] Cables respond to movement (tighten under acceleration)
  - [ ] No visible jitter at 60fps
  - [ ] Cables don't clip through cockpit mesh

  **Commit**: YES
  - Message: `feat(visual): add verlet-based cable rendering`
  - Files: `src/game/hooks/useVerletCable.ts`, `src/game/components/Cable.tsx`

---

- [ ] 7. Add Chase Camera

  **What to do**:
  - Use @react-three/drei camera utilities
  - Position camera behind and above podracer
  - Camera looks at podracer position
  - Add smooth follow (lerp camera position)
  - Camera rotation follows mesh rotation (not sphere)
  - Offset: ~(-15, 8, 0) in local space behind podracer

  **Must NOT do**:
  - Build custom camera rig (use Drei first)
  - Add speed-based FOV changes
  - Add camera shake effects

  **Parallelizable**: NO (depends on 5)

  **References**:
  - Drei camera: https://github.com/pmndrs/drei#cameras
  - ecctrl camera follow pattern

  **Acceptance Criteria**:
  - [ ] Camera positioned behind and above podracer
  - [ ] Camera follows when podracer moves
  - [ ] Camera rotates smoothly with podracer turns
  - [ ] No jerky camera movement
  - [ ] Works when podracer is stationary

  **Commit**: YES
  - Message: `feat(camera): add smooth chase camera`
  - Files: `src/game/PodracerController.tsx` or `src/game/Scene.tsx`

---

- [ ] 8. Polish and Create Component API

  **What to do**:
  - Extract configurable values to props:
    ```typescript
    interface PodracerControllerProps {
      acceleration?: number;      // default: 15
      turnSpeed?: number;         // default: 3
      maxSpeed?: number;          // for reference, actual limit via damping
      sphereRadius?: number;      // default: 1
      cableSegments?: number;     // default: 10
      position?: [number, number, number];
    }
    ```
  - Add TypeScript types for all components
  - Clean up any debug code
  - Ensure component is self-contained
  - Test edge cases:
    - Tab losing focus (pause animation?)
    - Rapid direction reversal
    - Near edge of ground plane

  **Must NOT do**:
  - Add features not in spec
  - Add debug UI that stays in production
  - Over-engineer prop validation

  **Parallelizable**: NO (depends on all above)

  **References**:
  - React component patterns
  - TypeScript best practices

  **Acceptance Criteria**:
  - [ ] Component renders with default props
  - [ ] Props can override defaults (test with different acceleration)
  - [ ] No TypeScript errors
  - [ ] No console warnings in production build
  - [ ] Code review: Self-contained, documented props

  **Commit**: YES
  - Message: `feat(api): finalize PodracerController component API and types`
  - Files: `src/game/PodracerController.tsx`, `src/game/types.ts`

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 0 | `feat(deps): add R3F, Rapier, Drei, and Zustand` | package.json | pnpm dev works |
| 1 | `feat(game): add R3F scene with physics provider` | Scene.tsx, page.tsx | Ground visible |
| 2 | `feat(physics): add rolling sphere rigid body` | PodracerController.tsx | Sphere on ground |
| 3 | `feat(visual): add placeholder podracer mesh` | PodracerController.tsx | Shape visible |
| 4 | `feat(input): add keyboard and gamepad input hook` | useInput.ts | Keys detected |
| 5 | `feat(movement): implement impulse-based movement` | PodracerController.tsx | Drives around |
| 6 | `feat(visual): add verlet-based cable rendering` | useVerletCable.ts, Cable.tsx | Cables visible |
| 7 | `feat(camera): add smooth chase camera` | Scene.tsx | Camera follows |
| 8 | `feat(api): finalize component API and types` | All game files | Clean build |

---

## Success Criteria

### Verification Commands
```bash
pnpm dev          # Should start without errors
pnpm build        # Should build without errors
```

### Manual Verification
1. Open `http://localhost:3000`
2. See podracer with cables on ground plane
3. Press WASD - podracer moves and turns
4. Camera follows smoothly
5. Cables sway with movement
6. Connect gamepad - analog controls work
7. No jitter, no physics explosions, 60fps

### Final Checklist
- [ ] All "Must Have" features present
- [ ] All "Must NOT Have" features absent
- [ ] Component is reusable (can drop into any R3F scene)
- [ ] Props allow customization
- [ ] TypeScript types complete
- [ ] No console errors/warnings

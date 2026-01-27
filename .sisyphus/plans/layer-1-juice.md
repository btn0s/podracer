# Layer 1: Juice & Feel

## Context

### Original Request
Make the podracer FEEL incredible through camera, audio, particles, and screen effects before adding gameplay systems.

### Why Juice First
From Episode I: Racer postmortem: "There was exactly one objective: go fast!"

Speed perception comes from:
- FOV changes (40% of perception)
- Motion blur (25%)
- Camera shake (20%)
- Audio cues (15%)

If the game doesn't feel fast at 10 units/sec, it won't feel fast at 400.

---

## Work Objectives

### Core Objective
Implement speed-reactive feedback systems that make the player FEEL velocity.

### Concrete Deliverables
- Dynamic camera system (FOV, shake, distance)
- Post-processing effects (blur, aberration, vignette)
- Engine audio system (3-layer RPM crossfade)
- Particle systems (exhaust, speed lines, sparks)

### Definition of Done
- [x] Standing still feels calm and controlled
- [x] Max speed feels overwhelming and barely-in-control
- [x] Transition between speeds is smooth and readable
- [x] Effects enhance gameplay, don't obscure it

### Must NOT Have
- Effects that cause motion sickness
- Audio that fatigues over time
- Particles that obscure track visibility
- Camera shake that makes controls feel unresponsive

---

## TODOs

### Camera System

- [x] 1. Dynamic FOV based on speed

  **What to do**:
  - Add FOV range to TUNING (restFOV: 60, maxSpeedFOV: 95)
  - Lerp camera FOV based on speedRatio each frame
  - Use smooth interpolation to avoid jarring changes

  **References**:
  - `src/game/PodracerController.tsx` - speedRatio calculation already exists
  - Three.js PerspectiveCamera.fov property

  **Acceptance Criteria**:
  - [x] FOV is 60 at rest
  - [x] FOV reaches 95 at max speed
  - [x] Transition feels smooth, not jarring

- [x] 2. Speed-based camera distance

  **What to do**:
  - Increase CAMERA.chaseDistance at higher speeds
  - Pull camera back to show more track ahead
  - Lerp smoothly to avoid pop

  **References**:
  - `src/game/PodracerController.tsx:32-39` - CAMERA config

  **Acceptance Criteria**:
  - [x] Camera pulls back ~20% at max speed
  - [x] Smooth transition, no popping

- [x] 3. Velocity-based camera shake

  **What to do**:
  - Add subtle position noise to camera
  - Intensity scales with speedRatio
  - Use simplex/perlin noise, not random jitter
  - Keep amplitude small (0.01-0.05 units)

  **References**:
  - Three.js SimplexNoise or custom noise function
  - Apply to camera position after chase calculation

  **Acceptance Criteria**:
  - [x] No shake at rest
  - [x] Subtle shake at max speed (barely perceptible)
  - [x] Shake doesn't make steering feel disconnected

---

### Post-Processing

- [x] 4. Setup post-processing pipeline

  **What to do**:
  - Install @react-three/postprocessing
  - Add EffectComposer to scene
  - Create speed-reactive effect wrapper component

  **References**:
  - https://docs.pmnd.rs/react-postprocessing
  - `src/game/Scene.tsx` - where to add EffectComposer

  **Acceptance Criteria**:
  - [x] EffectComposer renders without errors
  - [x] Effects can access speedRatio (via context or ref)

- [x] 5. Motion blur effect

  **What to do**:
  - Add velocity-based motion blur
  - Intensity: 0 at rest, 0.5-0.8 at max speed
  - Use radial blur (from center outward) for speed feel

  **References**:
  - @react-three/postprocessing MotionBlur or custom shader

  **Acceptance Criteria**:
  - [x] No blur when stationary
  - [x] Directional streaking at high speed
  - [x] Doesn't cause nausea (test with 5+ min play)

- [x] 6. Chromatic aberration at speed

  **What to do**:
  - Add ChromaticAberration effect
  - Offset: 0 at rest, 0.003-0.005 at max speed
  - Concentrated at screen edges

  **References**:
  - @react-three/postprocessing ChromaticAberration

  **Acceptance Criteria**:
  - [x] Clean image at rest
  - [x] Subtle color fringing at max speed
  - [x] Effect is atmospheric, not distracting

- [x] 7. Speed vignette

  **What to do**:
  - Darken screen edges at high speed
  - Creates tunnel vision effect
  - Intensity: 0.2 at rest, 0.5 at max speed

  **References**:
  - @react-three/postprocessing Vignette

  **Acceptance Criteria**:
  - [x] Subtle vignette always present
  - [x] Intensifies noticeably at max speed
  - [x] Doesn't obscure important track info

---

### Audio System

- [x] 8. Create audio manager infrastructure

  **What to do**:
  - Create `src/game/audio/` directory
  - Setup Web Audio API context or Howler.js
  - Create hook for accessing audio in components

  **References**:
  - Web Audio API or Howler.js
  - React context pattern for audio state

  **Acceptance Criteria**:
  - [x] Audio context initializes on user interaction
  - [x] Can play/stop sounds from components
  - [x] Volume/pitch can be controlled per-sound

- [x] 9. 3-layer engine audio

  **What to do**:
  - Create/source 3 engine loops: idle, mid, high RPM
  - Crossfade between layers based on speedRatio
  - All 3 play simultaneously, volumes blended

  **Blending formula**:
  ```
  idle:  1 - speedRatio (fades out as speed increases)
  mid:   bell curve peaking at 0.5 speedRatio
  high:  speedRatio (fades in as speed increases)
  ```

  **References**:
  - Need engine sound assets (placeholder sine waves OK for now)

  **Acceptance Criteria**:
  - [x] Idle engine sound when stationary
  - [x] Smooth crossfade through speed range
  - [x] High RPM whine at max speed
  - [x] No audio pops or clicks during transitions

- [x] 10. Wind noise layer

  **What to do**:
  - Add wind/rushing air sound
  - Volume scales with speedRatio² (quadratic)
  - Low-pass filter that opens with speed

  **Acceptance Criteria**:
  - [x] Silent wind at rest
  - [x] Rushing air sound at speed
  - [x] Feels natural, not like white noise

---

### Particles

- [x] 11. Engine exhaust trails

  **What to do**:
  - Add particle emitters behind each engine
  - Emit rate scales with throttle input
  - Particles fade and shrink over lifetime
  - Color: orange/yellow glow

  **References**:
  - `src/game/PodracerController.tsx` - engine mesh positions
  - drei Sparkles or custom particle system

  **Acceptance Criteria**:
  - [x] Visible exhaust when accelerating
  - [x] Trail length increases with speed
  - [x] Particles don't lag behind at high speed

- [x] 12. Speed lines at high velocity

  **What to do**:
  - Screen-space speed lines emerging from center
  - Only appear above 70% max speed
  - Opacity increases with speed
  - Lines converge toward movement direction

  **References**:
  - Shader-based or particle-based approaches
  - Could be post-processing effect

  **Acceptance Criteria**:
  - [x] No lines below speed threshold
  - [x] Dramatic lines at max speed
  - [x] Enhances speed feel without obscuring

---

## Task Dependencies

```
[4. Post-processing setup]
    ├── [5. Motion blur]
    ├── [6. Chromatic aberration]
    └── [7. Vignette]

[8. Audio manager]
    ├── [9. Engine audio]
    └── [10. Wind noise]

[1, 2, 3] Camera tasks - independent
[11, 12] Particle tasks - independent
```

## Parallelization

| Group | Tasks | Reason |
|-------|-------|--------|
| A | 1, 2, 3 | Camera work, same file |
| B | 4 → 5, 6, 7 | Post-processing, sequential setup then parallel effects |
| C | 8 → 9, 10 | Audio, sequential setup then parallel sounds |
| D | 11, 12 | Particles, independent |

Groups A, B, C, D can run in parallel.

---

## Commit Strategy

| After Task | Message |
|------------|---------|
| 1, 2, 3 | `feat: dynamic camera system (FOV, distance, shake)` |
| 4 | `feat: setup post-processing pipeline` |
| 5, 6, 7 | `feat: speed-reactive post-processing effects` |
| 8 | `feat: audio manager infrastructure` |
| 9, 10 | `feat: engine and wind audio layers` |
| 11, 12 | `feat: exhaust and speed line particles` |

---

## Success Criteria

### Verification
- [ ] Play for 5 minutes at varying speeds
- [ ] Speed FEELS different at 25%, 50%, 75%, 100%
- [ ] No motion sickness or eye strain
- [ ] Audio doesn't fatigue after extended play
- [ ] Effects enhance sense of speed, don't distract

### The Feel Test
Close your eyes and accelerate. Can you HEAR the speed increase?
Open your eyes at max speed. Does it feel overwhelming in a good way?

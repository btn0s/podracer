# Layer 2 Boost System - Work Plan

## Context

### Original Request
Implement a Layer 2 boost system for the Podracer game where:
1. Boost (Shift key) increases speed but generates heat
2. Heat is dangerous - reaching 100% causes dramatic engine blowout
3. Drifting cools the engine down
4. Creates a risk/reward flow state for skilled players

### Interview Summary
**Key Discussions**:
- Boost key: Shift (hold-to-boost, consistent with hold-to-accelerate)
- Boost+drift interaction: Both work simultaneously, boost wins (net +10%/s heat when drifting while boosting)
- Near-miss: DEFERRED to separate task (requires obstacle system)
- Blowout: Dramatic - explosion particles, screen flash, 2.5s disable, 50% speed penalty
- Post-blowout: Full reset to 0% heat, 0.5s cooldown before re-boost
- UI: Game-native CSS overlay with sci-fi styling (neon glow, gradients)
- Testing: Manual playtesting only

**Research Findings**:
- All effects use `1 - Math.exp(-smoothing * delta)` exponential smoothing pattern
- speedStore pattern: minimal Zustand interface with single value and setter
- No existing UI overlays in game (this is the first)
- EngineAudio uses audioManager singleton for Web Audio access
- Drift already detectable via `angleDiff` in PodracerController (line 202-205)

### Metis Review
**Identified Gaps** (addressed):
- Boost activation type not specified → Locked to hold-to-boost
- Boost+drift interaction ambiguous → Locked to simultaneous with boost winning
- Post-blowout recovery unclear → Locked to full reset with 0.5s cooldown
- Heat thresholds for UI states → Locked: 60% yellow, 80% red, 90% flashing
- Audio feedback requirements → Defined: beeping at 80%+, explosion on blowout

---

## Work Objectives

### Core Objective
Implement a complete boost system with heat management, drift cooling, and dramatic blowout consequences that creates a skill-based risk/reward loop.

### Concrete Deliverables
1. `src/game/stores/boostStore.ts` - Zustand store for heat and blowout state
2. `src/game/Scene.tsx` - Add boost to Controls enum and keyMap
3. `src/game/PodracerController.tsx` - Boost input, heat generation, drift cooling, blowout logic
4. `src/game/ui/HeatMeter.tsx` - HTML overlay with heat bar and warning states
5. `src/game/components/HeatAudio.tsx` - Warning beeps and blowout explosion sound
6. `src/game/components/ExhaustParticles.tsx` - Heat-based color shift (orange → red)
7. `src/game/components/SpeedEffects.tsx` - Boost-intensified post-processing

### Definition of Done
- [ ] Holding Shift while accelerating increases speed by 1.4x
- [ ] Heat rises at 25%/s while boosting
- [ ] Drifting (turn + speed) reduces heat at 15%/s
- [ ] Heat decays at 5%/s when not boosting
- [ ] 100% heat triggers dramatic blowout (explosion + 2.5s disable + 50% speed)
- [ ] Heat meter displays 0-100% with color transitions
- [ ] Warning beeps play at 80%+ heat
- [ ] Exhaust particles shift from orange to red with heat
- [ ] All effects are smooth (no stuttering, proper interpolation)

### Must Have
- Boost speed multiplier (1.4x)
- Heat generation while boosting
- Drift cooling mechanic
- Blowout at 100% heat with visual/audio feedback
- Heat meter UI overlay
- Warning audio at high heat

### Must NOT Have (Guardrails)
- ❌ Near-miss cooldown (deferred - requires obstacle system)
- ❌ Mobile/touch support (desktop only)
- ❌ New particle systems for boost (enhance existing only)
- ❌ New post-processing effects (modulate existing only)
- ❌ Second AudioContext (use audioManager singleton)
- ❌ Over-engineered UI (no holographic effects, no custom fonts)
- ❌ Automated tests (manual playtesting only)
- ❌ Speed state in boostStore (keep in PodracerController)

---

## Verification Strategy (MANDATORY)

### Test Decision
- **Infrastructure exists**: NO
- **User wants tests**: NO (Manual playtesting)
- **Framework**: none
- **QA approach**: Manual visual/audio verification via browser gameplay

### Manual QA Procedures

Each TODO includes detailed verification procedures using Playwright browser automation for visual verification and terminal for console log verification.

**Evidence Required:**
- Console output captured for state transitions
- Visual verification of effects in browser
- Audio verification (boost sound, warning beeps, explosion)

---

## Task Flow

```
[1: boostStore] ─────────────────────────────────┐
                                                 │
[2: Scene Controls] ─────────────────────────────┼─→ [3: PodracerController]
                                                 │           │
                                                 │           ├─→ [4: HeatMeter UI]
                                                 │           │
                                                 │           ├─→ [5: HeatAudio]
                                                 │           │
                                                 │           ├─→ [6: ExhaustParticles]
                                                 │           │
                                                 │           └─→ [7: SpeedEffects]
                                                 │
                                                 └─→ [8: Integration Testing]
```

## Parallelization

| Group | Tasks | Reason |
|-------|-------|--------|
| Foundation | 1, 2 | Independent - store and controls can be created simultaneously |
| Polish | 4, 5, 6, 7 | All depend on store but independent of each other |

| Task | Depends On | Reason |
|------|------------|--------|
| 3 | 1, 2 | Controller needs store and controls |
| 4, 5, 6, 7 | 1, 3 | Need store and controller emitting state |
| 8 | ALL | Integration requires all systems |

---

## TODOs

### Foundation Layer

- [ ] 1. Create boostStore.ts

  **What to do**:
  - Create new file `src/game/stores/boostStore.ts`
  - Define interface with: `heat` (0-100), `isBlownOut` (boolean), `blowoutTimeRemaining` (number)
  - Create Zustand store following speedStore pattern
  - Export store hook: `useBoostStore`
  - Include BOOST_TUNING constants object

  **Must NOT do**:
  - ❌ Do NOT store boost active state (derived from input + blowout)
  - ❌ Do NOT store speed values (managed by PodracerController)
  - ❌ Do NOT add complex selectors (keep minimal)

  **Parallelizable**: YES (with task 2)

  **References**:
  - `src/game/stores/speedStore.ts:1-12` - Exact pattern to follow (interface + create + export)
  - Draft tuning constants from `.sisyphus/drafts/layer-2-boost-system.md`

  **Acceptance Criteria**:
  - [ ] File created at `src/game/stores/boostStore.ts`
  - [ ] Interface defines: heat, isBlownOut, blowoutTimeRemaining, setHeat, setBlownOut, setBlowoutTime
  - [ ] BOOST_TUNING object exported with all constants
  - [ ] TypeScript compiles without errors
  - [ ] Store can be imported: `import { useBoostStore, BOOST_TUNING } from './stores/boostStore'`

  **Manual Verification**:
  - [ ] Using browser console: `window.__ZUSTAND_STORE__ = require('./stores/boostStore')` loads without error
  - [ ] TypeScript: `npx tsc --noEmit` passes

  **Commit**: YES
  - Message: `feat(boost): add boostStore with heat and blowout state`
  - Files: `src/game/stores/boostStore.ts`

---

- [ ] 2. Add boost to Controls enum and keyMap

  **What to do**:
  - Add `boost = "boost"` to Controls enum in Scene.tsx
  - Add keyMap entry: `{ name: Controls.boost, keys: ["ShiftLeft", "ShiftRight"] }`

  **Must NOT do**:
  - ❌ Do NOT change existing WASD/arrow bindings
  - ❌ Do NOT add UI components yet (separate task)

  **Parallelizable**: YES (with task 1)

  **References**:
  - `src/game/Scene.tsx:17-29` - Controls enum and keyMap array

  **Acceptance Criteria**:
  - [ ] Controls enum has `boost = "boost"` member
  - [ ] keyMap has entry for ShiftLeft and ShiftRight
  - [ ] TypeScript compiles without errors

  **Manual Verification**:
  - [ ] Using browser dev tools: Hold Shift, verify key event fires in React DevTools
  - [ ] `npm run dev` starts without errors

  **Commit**: YES
  - Message: `feat(controls): add boost key binding (Shift)`
  - Files: `src/game/Scene.tsx`

---

### Core Mechanics Layer

- [ ] 3. Implement boost mechanics in PodracerController

  **What to do**:
  - Import `useBoostStore` and `BOOST_TUNING`
  - Add boost key check: `const boost = keys.boost && forward > 0 && !isBlownOut`
  - Heat generation: `if (boost) heat += BOOST_TUNING.heatGenPerSecond * delta`
  - Drift detection: `const isDrifting = Math.abs(turn) > 0 && speed > BOOST_TUNING.driftSpeedThreshold && speedRatio > BOOST_TUNING.driftSpeedRatioThreshold`
  - Drift cooling: `if (isDrifting) heat -= BOOST_TUNING.driftCoolPerSecond * delta`
  - Passive decay: `if (!boost) heat -= BOOST_TUNING.heatDecayPerSecond * delta`
  - Clamp heat: `heat = Math.max(0, Math.min(100, heat))`
  - Blowout trigger: `if (heat >= 100 && !isBlownOut) triggerBlowout()`
  - Blowout countdown: Decrement `blowoutTimeRemaining`, reset when reaches 0
  - Speed modifier: `if (boost) speed *= BOOST_TUNING.speedMultiplier` after acceleration
  - Speed penalty: `if (isBlownOut) speed *= BOOST_TUNING.blowoutSpeedPenalty`
  - Update store: `setHeat(heat)`, `setBlownOut(isBlownOut)`, `setBlowoutTime(time)`

  **Must NOT do**:
  - ❌ Do NOT modify camera logic
  - ❌ Do NOT add visual effects (separate tasks)
  - ❌ Do NOT add audio (separate task)
  - ❌ Do NOT create new state outside store

  **Parallelizable**: NO (depends on 1, 2)

  **References**:
  - `src/game/PodracerController.tsx:177-196` - Speed calculation block to modify
  - `src/game/PodracerController.tsx:186-188` - Turn rate calculation (use `turn` variable)
  - `src/game/PodracerController.tsx:202-205` - angleDiff calculation (drift indicator)
  - `src/game/stores/boostStore.ts` - Store to import (from task 1)

  **Acceptance Criteria**:
  - [ ] Holding Shift + Forward increases speed beyond normal max
  - [ ] Heat value increases while boosting (logged to console)
  - [ ] Heat decreases while drifting (turn + speed)
  - [ ] Heat decays slowly when idle
  - [ ] Heat triggers blowout at 100%
  - [ ] Blowout disables boost for 2.5s
  - [ ] Blowout applies 50% speed penalty
  - [ ] Heat resets to 0% after blowout recovery
  - [ ] 0.5s cooldown before boost re-activates after blowout

  **Manual Verification**:
  - [ ] Using playwright browser automation:
    - Navigate to: `http://localhost:3000`
    - Action: Hold W (accelerate), observe base speed
    - Action: Hold W + Shift, observe increased speed
    - Verify: Speed visually increases (faster motion blur, FOV change)
  - [ ] Console verification:
    - Add `console.log({ heat, boost, isDrifting, isBlownOut })` temporarily
    - Verify heat rises 0→100 in ~4 seconds of boosting
    - Verify heat drops when turning while moving
    - Verify blowout triggers at 100%

  **Commit**: YES
  - Message: `feat(boost): implement heat generation, drift cooling, and blowout mechanics`
  - Files: `src/game/PodracerController.tsx`

---

### Feedback Layer (Parallelizable)

- [ ] 4. Create HeatMeter UI overlay

  **What to do**:
  - Create new file `src/game/ui/HeatMeter.tsx`
  - Create CSS-in-JS or inline styles for:
    - Fixed position container (top-right corner)
    - Vertical heat bar (0-100% fill)
    - Color transitions: green → yellow (60%) → red (80%) → flashing (90%+)
    - Sci-fi styling: neon glow, gradient, subtle animation
    - "DANGER" label at 90%+
    - "BLOWOUT" flash during blowout
  - Subscribe to boostStore for heat value
  - Use CSS transitions for smooth color changes
  - Add to Scene.tsx render (outside Canvas, as HTML overlay)

  **Must NOT do**:
  - ❌ Do NOT use shadcn components
  - ❌ Do NOT add custom fonts
  - ❌ Do NOT create complex animations (CSS only)
  - ❌ Do NOT block pointer events (pass-through)

  **Parallelizable**: YES (with 5, 6, 7)

  **References**:
  - `src/game/stores/boostStore.ts` - Subscribe to heat value
  - `src/game/Scene.tsx:55-67` - Where to add HeatMeter (outside Canvas element)
  - BOOST_TUNING thresholds: warningHeatThreshold (60), dangerHeatThreshold (80), criticalHeatThreshold (90)

  **Acceptance Criteria**:
  - [ ] Heat meter visible in top-right corner
  - [ ] Bar fills from 0-100% matching heat value
  - [ ] Green color at 0-59%
  - [ ] Yellow color at 60-79%
  - [ ] Red color at 80-89%
  - [ ] Flashing red at 90-99%
  - [ ] "DANGER" text appears at 90%+
  - [ ] "BLOWOUT" flash on blowout trigger
  - [ ] Smooth transitions between states

  **Manual Verification**:
  - [ ] Using playwright browser automation:
    - Navigate to: `http://localhost:3000`
    - Screenshot: Initial state (green bar, low fill)
    - Action: Hold W + Shift for 2s
    - Screenshot: Mid-heat state (yellow bar, ~50% fill)
    - Action: Continue holding for 2s
    - Screenshot: High heat state (red bar, ~80% fill)
    - Action: Continue until blowout
    - Screenshot: Blowout state (flashing, "BLOWOUT" text)

  **Commit**: YES
  - Message: `feat(ui): add HeatMeter overlay with warning states`
  - Files: `src/game/ui/HeatMeter.tsx`, `src/game/Scene.tsx`

---

- [ ] 5. Add HeatAudio feedback

  **What to do**:
  - Create new file `src/game/components/HeatAudio.tsx`
  - Follow EngineAudio.tsx pattern for audioManager access
  - Create warning beep oscillator (square wave, 800Hz)
  - Beep starts at 80% heat, frequency increases with heat:
    - 80%: 1 beep/sec
    - 90%: 2 beeps/sec
    - 95%: 4 beeps/sec
  - Create blowout explosion sound (noise burst + low rumble)
  - Smooth volume ramps (no clicks)
  - Respect master volume via audioManager.getMasterGain()

  **Must NOT do**:
  - ❌ Do NOT create new AudioContext (use audioManager)
  - ❌ Do NOT use external audio files
  - ❌ Do NOT conflict with EngineAudio frequencies

  **Parallelizable**: YES (with 4, 6, 7)

  **References**:
  - `src/game/components/EngineAudio.tsx:76-140` - Audio initialization pattern with audioManager
  - `src/game/components/EngineAudio.tsx:48-59` - createNoiseBuffer for explosion sound
  - `src/game/audio/useAudio.ts` - audioManager singleton
  - `src/game/stores/boostStore.ts` - Subscribe to heat and isBlownOut

  **Acceptance Criteria**:
  - [ ] No audio below 80% heat
  - [ ] Warning beeps start at 80% heat
  - [ ] Beep frequency increases as heat rises
  - [ ] Explosion sound plays on blowout
  - [ ] Audio fades in/out smoothly (no clicks)
  - [ ] Audio respects master volume

  **Manual Verification**:
  - [ ] Audio verification (manual listening):
    - Start game, boost to 80% heat
    - Verify: Single beep per second starts
    - Continue to 90%
    - Verify: Beeps speed up to 2/sec
    - Continue to blowout
    - Verify: Loud explosion sound plays
    - Verify: All audio respects system volume

  **Commit**: YES
  - Message: `feat(audio): add heat warning beeps and blowout explosion`
  - Files: `src/game/components/HeatAudio.tsx`, `src/game/Scene.tsx`

---

- [ ] 6. Enhance ExhaustParticles with heat color shift

  **What to do**:
  - Import `useBoostStore` to get heat value
  - Modify particle hue calculation to shift with heat:
    - Base hue: 0.08 (orange) at 0% heat
    - Danger hue: 0.02 (red) at 100% heat
    - Formula: `hue = 0.08 - (heat / 100) * 0.06`
  - Increase particle brightness with heat: `saturation = 1.0 + (heat / 100) * 0.2`
  - Increase emission rate while boosting (optional enhancement)

  **Must NOT do**:
  - ❌ Do NOT increase particle count (stay at 200 per engine)
  - ❌ Do NOT create new particle systems
  - ❌ Do NOT modify particle physics

  **Parallelizable**: YES (with 4, 5, 7)

  **References**:
  - `src/game/components/ExhaustParticles.tsx:131-135` - Hue calculation to modify
  - `src/game/components/ExhaustParticles.tsx:154-158` - Fade color calculation
  - `src/game/stores/boostStore.ts` - Import for heat value

  **Acceptance Criteria**:
  - [ ] Particles are orange at 0% heat
  - [ ] Particles shift toward red as heat increases
  - [ ] Particles are bright red at 100% heat
  - [ ] Color transition is smooth (no popping)

  **Manual Verification**:
  - [ ] Using playwright browser automation:
    - Navigate to: `http://localhost:3000`
    - Action: Accelerate (no boost)
    - Screenshot: Exhaust particles (should be orange)
    - Action: Hold boost to 50% heat
    - Screenshot: Exhaust particles (should be orange-red)
    - Action: Hold boost to 90% heat
    - Screenshot: Exhaust particles (should be bright red)

  **Commit**: YES
  - Message: `feat(particles): exhaust color shifts with engine heat`
  - Files: `src/game/components/ExhaustParticles.tsx`

---

- [ ] 7. Enhance SpeedEffects with boost intensity

  **What to do**:
  - Import `useBoostStore` to get heat and isBlownOut
  - Modify radial blur intensity:
    - Base: `speedRatio * 1.2`
    - With heat: `speedRatio * 1.2 * (1 + heat / 100 * 0.5)`
  - Modify chromatic aberration:
    - Base: `speedRatio * 0.008`
    - With heat: `speedRatio * 0.008 * (1 + heat / 100 * 0.3)`
  - Modify vignette darkness:
    - Add red tint component at high heat
  - Blowout flash: Brief white flash (0.2s) on blowout trigger

  **Must NOT do**:
  - ❌ Do NOT add new effects to EffectComposer
  - ❌ Do NOT create second EffectComposer
  - ❌ Do NOT cause performance issues

  **Parallelizable**: YES (with 4, 5, 6)

  **References**:
  - `src/game/components/SpeedEffects.tsx:92-96` - Effect intensity calculations to modify
  - `src/game/components/SpeedEffects.tsx:82-116` - SpeedEffects component
  - `src/game/stores/boostStore.ts` - Import for heat and isBlownOut

  **Acceptance Criteria**:
  - [ ] Radial blur intensifies with heat
  - [ ] Chromatic aberration increases with heat
  - [ ] Visual intensity returns to normal after blowout recovery
  - [ ] Brief white flash on blowout
  - [ ] Effects are smooth (no stuttering)

  **Manual Verification**:
  - [ ] Using playwright browser automation:
    - Navigate to: `http://localhost:3000`
    - Action: Accelerate to max speed (no boost)
    - Screenshot: Note blur/aberration level
    - Action: Boost to 80% heat
    - Screenshot: Compare - effects should be more intense
    - Action: Trigger blowout
    - Verify: Brief white flash visible

  **Commit**: YES
  - Message: `feat(effects): boost intensifies post-processing with heat`
  - Files: `src/game/components/SpeedEffects.tsx`

---

### Integration Layer

- [ ] 8. Integration testing and tuning pass

  **What to do**:
  - Playtest full boost → heat → drift → blowout loop
  - Verify all systems interact correctly
  - Tune values if needed (heat rates, cooldown amounts)
  - Verify no console errors
  - Verify no visual glitches
  - Remove any debug console.logs
  - Verify performance (no frame drops)

  **Must NOT do**:
  - ❌ Do NOT add new features
  - ❌ Do NOT change core mechanics
  - ❌ Do NOT skip any verification step

  **Parallelizable**: NO (depends on ALL previous tasks)

  **References**:
  - All files created/modified in tasks 1-7
  - BOOST_TUNING values in boostStore.ts

  **Acceptance Criteria**:
  - [ ] Full loop works: boost → heat rises → drift cools → blowout triggers → recovery
  - [ ] No console errors
  - [ ] No visual glitches
  - [ ] Stable 60fps during boost/blowout
  - [ ] All effects synchronized (audio matches visuals)
  - [ ] Game feels fun and balanced

  **Manual Verification**:
  - [ ] Full playtest session (5 minutes minimum):
    - Test: Normal driving (no boost) - baseline behavior
    - Test: Boost to 50% heat, release, verify decay
    - Test: Boost while drifting, verify heat rises slowly
    - Test: Boost to blowout, verify full sequence
    - Test: Recovery and immediate re-boost attempt
    - Test: Rapid boost on/off (no state bugs)
    - Test: Drift cooling without boosting
  - [ ] Performance check: Open DevTools Performance tab, verify no frame drops
  - [ ] Console check: No errors or warnings

  **Commit**: YES
  - Message: `feat(boost): complete layer 2 boost system integration`
  - Files: Any tuning adjustments

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 1 | `feat(boost): add boostStore with heat and blowout state` | boostStore.ts | TSC compiles |
| 2 | `feat(controls): add boost key binding (Shift)` | Scene.tsx | Dev server starts |
| 3 | `feat(boost): implement heat generation, drift cooling, and blowout mechanics` | PodracerController.tsx | Console logs correct |
| 4 | `feat(ui): add HeatMeter overlay with warning states` | HeatMeter.tsx, Scene.tsx | Visual inspection |
| 5 | `feat(audio): add heat warning beeps and blowout explosion` | HeatAudio.tsx, Scene.tsx | Audio plays |
| 6 | `feat(particles): exhaust color shifts with engine heat` | ExhaustParticles.tsx | Visual inspection |
| 7 | `feat(effects): boost intensifies post-processing with heat` | SpeedEffects.tsx | Visual inspection |
| 8 | `feat(boost): complete layer 2 boost system integration` | any tuning | Full playtest |

---

## Success Criteria

### Verification Commands
```bash
npm run dev           # Dev server starts without errors
npx tsc --noEmit      # TypeScript compiles
```

### Final Checklist
- [ ] All "Must Have" features present and working
- [ ] All "Must NOT Have" guardrails respected
- [ ] No console errors during gameplay
- [ ] Stable 60fps performance
- [ ] All 8 commits made with proper messages
- [ ] Game feels fun - boost creates meaningful risk/reward decisions

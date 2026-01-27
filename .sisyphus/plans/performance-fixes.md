# Podracer Performance Fixes

## Context

### Original Request
Fix 6 performance issues identified in a comprehensive performance review of the podracer game. Issues range from expensive noise computations per frame to unnecessary object allocations in render loops.

### Interview Summary
**Key Discussions**:
- Noise optimization: Frame-skip approach (compute every 2-3 frames, cache between)
- Cable optimization: Threshold check (only recreate if moved significantly)
- DustParticles: Confirmed already optimized - no fix needed

**Research Findings**:
- DustParticles does NOT allocate Color objects in update loop (lines 209-212 use direct multiplication)
- Original issue list had 6 items, reduced to 5 actual fixes needed
- No test infrastructure exists - manual verification required

### Metis Review
**Identified Gaps** (addressed):
- DustParticles issue was misdiagnosed - verified and removed from scope
- Threshold value for Cable needs to be empirically tuned - added verification step

---

## Work Objectives

### Core Objective
Eliminate unnecessary per-frame computations and object allocations to improve frame rate stability, especially in lower-powered browsers.

### Concrete Deliverables
- PodracerController.tsx with cached noise values (frame-skip pattern)
- Cable.tsx with movement threshold check
- ExhaustParticles.tsx with scratch Color object
- SpeedEffects.tsx with memoized Vector2
- HeatMeter.tsx with shallow store subscription

### Definition of Done
- [ ] `npm run build` succeeds with no errors
- [ ] Game runs at stable 60fps in Chrome DevTools Performance panel
- [ ] All visual effects (camera shake, cables, particles, post-processing) work identically to before
- [ ] No console errors or warnings

### Must Have
- Frame-skip noise caching in PodracerController
- Threshold check in Cable (skip geometry recreation if not moved)
- Scratch Color reuse in ExhaustParticles
- Memoized Vector2 in SpeedEffects
- Shallow selector in HeatMeter

### Must NOT Have (Guardrails)
- DO NOT change any tuning constants (CAMERA, TUNING, VISUALS, etc.)
- DO NOT refactor file structure or component hierarchy
- DO NOT change visual appearance of any effect
- DO NOT add new dependencies
- DO NOT modify physics behavior
- DO NOT touch files not listed in deliverables

---

## Verification Strategy (MANDATORY)

### Test Decision
- **Infrastructure exists**: NO
- **User wants tests**: Manual-only
- **Framework**: none

### Manual QA Protocol
Each task includes verification via:
1. `npm run dev` - Start dev server
2. Browser DevTools Performance panel - Record 5-second gameplay sample
3. Visual inspection - Confirm effects look identical to before
4. Console check - No errors or warnings

**Evidence Required:**
- Before/after performance recordings (optional but recommended)
- Visual confirmation that effects are unchanged
- Console is clean

---

## Task Flow

```
Task 0 (Baseline) ─┬─> Task 1 (Noise) ────────────┐
                   ├─> Task 2 (Cable) ────────────┤
                   ├─> Task 3 (ExhaustParticles) ─┼─> Task 5 (Final Verify)
                   ├─> Task 4 (SpeedEffects) ─────┤
                   └─> Task 4b (HeatMeter) ───────┘
```

## Parallelization

| Group | Tasks | Reason |
|-------|-------|--------|
| A | 1, 2, 3, 4, 4b | All modify independent files, no dependencies between them |

| Task | Depends On | Reason |
|------|------------|--------|
| 1-4b | 0 | Need baseline metrics first |
| 5 | 1, 2, 3, 4, 4b | Final verification after all fixes |

---

## TODOs

- [ ] 0. Capture Baseline Performance Metrics

  **What to do**:
  - Run `npm run dev` and open game at http://localhost:3000
  - Open Chrome DevTools > Performance tab
  - Record a 5-second sample while playing (accelerating, boosting, turning)
  - Note average FPS, frame time, and any jank spikes
  - Screenshot the flame chart for reference

  **Must NOT do**:
  - Make any code changes
  - Optimize browser settings (test in default state)

  **Parallelizable**: NO (must complete before other tasks)

  **References**:
  - Chrome DevTools Performance guide: https://developer.chrome.com/docs/devtools/performance

  **Acceptance Criteria**:
  - [ ] Dev server running at localhost:3000
  - [ ] Performance recording captured (5+ seconds of gameplay)
  - [ ] Baseline FPS noted (expected: variable/janky in some browsers)
  - [ ] Screenshot saved for comparison

  **Commit**: NO (no code changes)

---

- [ ] 1. Fix PodracerController.tsx - Cache Noise Values with Frame-Skip

  **What to do**:
  1. Add refs to cache noise values and frame counter after line 154:
     ```typescript
     const noiseCache = useRef({ 
       lowX: 0, lowY: 0, midX: 0, midY: 0, highX: 0, highY: 0, lowZ: 0,
       deathNoise: 0 
     });
     const noiseFrame = useRef(0);
     ```
  
  2. At the start of useFrame (after line 181), increment frame counter:
     ```typescript
     noiseFrame.current++;
     ```
  
  3. Replace lines 328-338 (camera shake noise block) with:
     ```typescript
     const now = state.clock.elapsedTime;
     const shakeIntensity = speedRatio * speedRatio;
     if (shakeIntensity > 0.001) {
       // Recompute noise every 3 frames (~20Hz at 60fps, still smooth)
       if (noiseFrame.current % 3 === 0) {
         noiseCache.current.lowX = simplex2D(now * CAMERA.shakeFrequencyLow, 0);
         noiseCache.current.lowY = simplex2D(0, now * CAMERA.shakeFrequencyLow);
         noiseCache.current.midX = simplex2D(now * CAMERA.shakeFrequencyMid, 100);
         noiseCache.current.midY = simplex2D(100, now * CAMERA.shakeFrequencyMid);
         noiseCache.current.highX = simplex2D(now * CAMERA.shakeFrequencyHigh, 200);
         noiseCache.current.highY = simplex2D(200, now * CAMERA.shakeFrequencyHigh);
         noiseCache.current.lowZ = simplex2D(now * CAMERA.shakeFrequencyLow, 300);
       }
       const { lowX, lowY, midX, midY, highX, highY, lowZ } = noiseCache.current;
       
       v.worldCamPos.x += (lowX * 0.5 + midX * 0.3 + highX * 0.2) * shakeIntensity * CAMERA.shakeAmplitudeXY;
       v.worldCamPos.y += (lowY * 0.5 + midY * 0.3 + highY * 0.2) * shakeIntensity * CAMERA.shakeAmplitudeXY;
       v.worldCamPos.z += lowZ * shakeIntensity * CAMERA.shakeAmplitudeZ;
     }
     ```
  
  4. Replace line 229 (death steer noise) with:
     ```typescript
     if (noiseFrame.current % 3 === 0) {
       noiseCache.current.deathNoise = simplex2D(now * DEATH_TUNING.deathSteerNoiseFreq, 0);
     }
     turn += noiseCache.current.deathNoise * DEATH_TUNING.deathSteerNoise;
     ```
     Note: Need to move `const now = state.clock.elapsedTime;` earlier in the function (before line 225)

  **Must NOT do**:
  - Change CAMERA tuning constants
  - Alter the shake amplitude or frequency values
  - Remove the shakeIntensity > 0.001 early-exit check

  **Parallelizable**: YES (with tasks 2, 3, 4, 4b)

  **References**:
  - `src/game/PodracerController.tsx:18-71` - simplex2D implementation (don't modify)
  - `src/game/PodracerController.tsx:91-104` - CAMERA constants (don't modify)
  - `src/game/PodracerController.tsx:325-339` - Current camera shake code (replace)
  - `src/game/PodracerController.tsx:228-230` - Current death noise code (replace)

  **Acceptance Criteria**:
  - [ ] TypeScript compiles: `npx tsc --noEmit` passes
  - [ ] Camera shake still visible and smooth when accelerating
  - [ ] Death state steering wobble still present
  - [ ] No console errors
  - [ ] Performance: noise calls reduced from 8/frame to ~2.7/frame average

  **Commit**: YES
  - Message: `perf(podracer): cache noise values with frame-skip pattern`
  - Files: `src/game/PodracerController.tsx`
  - Pre-commit: `npm run build`

---

- [ ] 2. Fix Cable.tsx - Add Movement Threshold Check

  **What to do**:
  1. Add a ref to track last update positions after line 40:
     ```typescript
     const lastUpdateRef = useRef<{ points: Vector3[] } | null>(null);
     ```
  
  2. Add a helper function after line 52 (after scratchVectors useMemo):
     ```typescript
     const MOVEMENT_THRESHOLD = 0.01; // Skip update if total movement < this
     
     const hasMovedSignificantly = useCallback((newPoints: Vector3[]): boolean => {
       if (!lastUpdateRef.current) return true;
       const lastPoints = lastUpdateRef.current.points;
       let totalMovement = 0;
       for (let i = 0; i < newPoints.length; i++) {
         totalMovement += newPoints[i].distanceTo(lastPoints[i]);
         if (totalMovement > MOVEMENT_THRESHOLD) return true;
       }
       return false;
     }, []);
     ```
  
  3. Modify useFrame (lines 83-131) to check threshold before geometry recreation:
     ```typescript
     useFrame(() => {
       if (
         !meshRef.current ||
         !cablePoints.current.length ||
         !geometryRef.current ||
         !curveRef.current
       )
         return;
     
       for (let i = 0; i < cablePoints.current.length; i++) {
         scratchVectors[i].copy(cablePoints.current[i]);
       }
     
       // Skip expensive geometry recreation if cable hasn't moved much
       if (!hasMovedSignificantly(scratchVectors)) {
         return;
       }
     
       // Store current positions for next frame comparison
       if (!lastUpdateRef.current) {
         lastUpdateRef.current = { points: scratchVectors.map(v => v.clone()) };
       } else {
         for (let i = 0; i < scratchVectors.length; i++) {
           lastUpdateRef.current.points[i].copy(scratchVectors[i]);
         }
       }
     
       curveRef.current.points = scratchVectors;
     
       // ... rest of geometry recreation code unchanged ...
     ```
  
  4. Add `useCallback` to imports on line 3

  **Must NOT do**:
  - Change the TubeGeometry parameters
  - Modify the buffer copying logic
  - Change the initial geometry creation in useEffect
  - Alter the visual appearance of cables

  **Parallelizable**: YES (with tasks 1, 3, 4, 4b)

  **References**:
  - `src/game/components/Cable.tsx:83-131` - Current useFrame implementation
  - `src/game/components/Cable.tsx:50-52` - scratchVectors pattern to follow
  - `src/game/hooks/useVerletCable.ts` - Cable physics (don't modify)

  **Acceptance Criteria**:
  - [ ] TypeScript compiles: `npx tsc --noEmit` passes
  - [ ] Cables still animate smoothly when pod turns/rolls
  - [ ] Cables have correct sag and physics feel
  - [ ] No visual jitter or snapping
  - [ ] Performance: geometry recreations reduced when pod is still/moving slowly

  **Commit**: YES
  - Message: `perf(cable): add movement threshold to skip redundant geometry updates`
  - Files: `src/game/components/Cable.tsx`
  - Pre-commit: `npm run build`

---

- [ ] 3. Fix ExhaustParticles.tsx - Reuse Scratch Color Object

  **What to do**:
  1. Add scratch Color after data useMemo (after line 58):
     ```typescript
     const scratchColor = useMemo(() => new THREE.Color(), []);
     ```
  
  2. Replace line 171 (in emission block):
     ```typescript
     // OLD: const color = new THREE.Color().setHSL(hue, 1, T.colorLightness + heatRatio * T.colorLightnessHeat);
     scratchColor.setHSL(hue, 1, T.colorLightness + heatRatio * T.colorLightnessHeat);
     colors[i * 3] = scratchColor.r;
     colors[i * 3 + 1] = scratchColor.g;
     colors[i * 3 + 2] = scratchColor.b;
     ```
  
  3. Replace line 200 (in update loop):
     ```typescript
     // OLD: const color = new THREE.Color().setHSL(hue, 1, lightness);
     scratchColor.setHSL(hue, 1, lightness);
     colors[i * 3] = scratchColor.r;
     colors[i * 3 + 1] = scratchColor.g;
     colors[i * 3 + 2] = scratchColor.b;
     ```

  **Must NOT do**:
  - Change HSL calculation logic
  - Modify particle count or tuning constants
  - Alter the particle emission rate or conditions

  **Parallelizable**: YES (with tasks 1, 2, 4, 4b)

  **References**:
  - `src/game/components/ExhaustParticles.tsx:48-58` - data useMemo (add scratchColor after)
  - `src/game/components/ExhaustParticles.tsx:170-174` - Emission color assignment (modify)
  - `src/game/components/ExhaustParticles.tsx:198-203` - Update loop color assignment (modify)
  - THREE.Color docs: https://threejs.org/docs/#api/en/math/Color.setHSL

  **Acceptance Criteria**:
  - [ ] TypeScript compiles: `npx tsc --noEmit` passes
  - [ ] Exhaust particles still visible and colorful when boosting
  - [ ] Color transitions still smooth (orange to yellow based on heat)
  - [ ] No console errors
  - [ ] Performance: 0 Color allocations per frame (was ~400)

  **Commit**: YES
  - Message: `perf(exhaust): reuse scratch Color object to eliminate allocations`
  - Files: `src/game/components/ExhaustParticles.tsx`
  - Pre-commit: `npm run build`

---

- [ ] 4. Fix SpeedEffects.tsx - Memoize Vector2 for ChromaticAberration

  **What to do**:
  1. Add a ref for the Vector2 after smoothedBoostRef (after line 87):
     ```typescript
     const chromaticOffsetRef = useRef(new Vector2(0, 0));
     ```
  
  2. Update the Vector2 in useFrame (add after line 96):
     ```typescript
     const chromaticOffset = smoothedSpeedRef.current * 0.008 + smoothedBoostRef.current * 0.006 + heatRatio * 0.004;
     chromaticOffsetRef.current.set(chromaticOffset, chromaticOffset);
     ```
  
  3. Move `heatRatio` calculation inside useFrame (currently on line 99, which runs every render)
  
  4. Replace line 114:
     ```typescript
     // OLD: offset={new Vector2(chromaticOffset, chromaticOffset)}
     offset={chromaticOffsetRef.current}
     ```
  
  5. Remove the `chromaticOffset` calculation from render scope (line 104)

  **Must NOT do**:
  - Change the chromatic aberration intensity formula
  - Modify other post-processing effects
  - Alter blend functions or modulation settings

  **Parallelizable**: YES (with tasks 1, 2, 3, 4b)

  **References**:
  - `src/game/components/SpeedEffects.tsx:86-87` - smoothedBoostRef pattern to follow
  - `src/game/components/SpeedEffects.tsx:89-97` - useFrame where Vector2 should be updated
  - `src/game/components/SpeedEffects.tsx:112-117` - ChromaticAberration component (modify offset prop)
  - @react-three/postprocessing ChromaticAberration docs

  **Acceptance Criteria**:
  - [ ] TypeScript compiles: `npx tsc --noEmit` passes
  - [ ] Chromatic aberration still visible at high speed
  - [ ] Effect intensifies during boost
  - [ ] No console errors
  - [ ] Performance: 0 Vector2 allocations per render (was 1)

  **Commit**: YES
  - Message: `perf(effects): memoize Vector2 for chromatic aberration offset`
  - Files: `src/game/components/SpeedEffects.tsx`
  - Pre-commit: `npm run build`

---

- [ ] 4b. Fix HeatMeter.tsx - Use Shallow Store Subscription

  **What to do**:
  1. Add shallow import at top of file:
     ```typescript
     import { useShallow } from 'zustand/shallow';
     ```
  
  2. Replace line 8:
     ```typescript
     // OLD: const { heat, heatState, isBoosting, isDying } = useEngineStore();
     const { heat, heatState, isBoosting, isDying } = useEngineStore(
       useShallow((state) => ({
         heat: state.heat,
         heatState: state.heatState,
         isBoosting: state.isBoosting,
         isDying: state.isDying,
       }))
     );
     ```

  **Must NOT do**:
  - Change what values are extracted from store
  - Modify UI rendering logic
  - Alter animations or styles

  **Parallelizable**: YES (with tasks 1, 2, 3, 4)

  **References**:
  - `src/game/ui/HeatMeter.tsx:1-8` - Current imports and store usage
  - `src/game/stores/engineStore.ts` - Engine store definition (don't modify)
  - Zustand shallow docs: https://zustand.docs.pmnd.rs/guides/prevent-rerenders-with-use-shallow

  **Acceptance Criteria**:
  - [ ] TypeScript compiles: `npx tsc --noEmit` passes
  - [ ] Heat meter displays correctly (speed, heat ring, boost indicator)
  - [ ] Overheat warning and death overlay still work
  - [ ] No console errors
  - [ ] Performance: HeatMeter only re-renders when subscribed values change

  **Commit**: YES
  - Message: `perf(ui): use shallow selector for HeatMeter store subscription`
  - Files: `src/game/ui/HeatMeter.tsx`
  - Pre-commit: `npm run build`

---

- [ ] 5. Final Verification - Compare Performance Metrics

  **What to do**:
  - Run `npm run build` to ensure production build succeeds
  - Run `npm run dev` and open game at http://localhost:3000
  - Open Chrome DevTools > Performance tab
  - Record a 5-second sample with same gameplay pattern as Task 0
  - Compare average FPS and frame times to baseline
  - Verify all visual effects work correctly:
    - Camera shake at high speed
    - Cable sag and animation
    - Exhaust particles when boosting
    - Chromatic aberration at speed
    - Heat meter updates
    - Death/overheat states

  **Must NOT do**:
  - Make additional code changes
  - Change any game behavior

  **Parallelizable**: NO (requires all other tasks complete)

  **References**:
  - Task 0 baseline metrics (compare against)
  - All modified files for visual effect verification

  **Acceptance Criteria**:
  - [ ] `npm run build` succeeds
  - [ ] No TypeScript or ESLint errors
  - [ ] FPS improved or stable (no regression)
  - [ ] All 5 visual effects verified working
  - [ ] No console errors
  - [ ] Game plays identically to before fixes

  **Commit**: NO (no code changes)

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 1 | `perf(podracer): cache noise values with frame-skip pattern` | PodracerController.tsx | `npm run build` |
| 2 | `perf(cable): add movement threshold to skip redundant geometry updates` | Cable.tsx | `npm run build` |
| 3 | `perf(exhaust): reuse scratch Color object to eliminate allocations` | ExhaustParticles.tsx | `npm run build` |
| 4 | `perf(effects): memoize Vector2 for chromatic aberration offset` | SpeedEffects.tsx | `npm run build` |
| 4b | `perf(ui): use shallow selector for HeatMeter store subscription` | HeatMeter.tsx | `npm run build` |

**Note**: Tasks 1, 2, 3, 4, 4b can be committed in any order since they're independent.

---

## Success Criteria

### Verification Commands
```bash
npm run build     # Expected: Build successful, no errors
npx tsc --noEmit  # Expected: No type errors
npm run lint      # Expected: No lint errors
```

### Final Checklist
- [ ] All 5 files modified (PodracerController, Cable, ExhaustParticles, SpeedEffects, HeatMeter)
- [ ] DustParticles NOT modified (already optimized)
- [ ] No tuning constants changed
- [ ] No visual differences in effects
- [ ] Build succeeds
- [ ] Performance improved (fewer allocations, cached computations)

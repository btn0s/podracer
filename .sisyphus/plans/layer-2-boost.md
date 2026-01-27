# Layer 2: Boost System

## Context

### Original Request
Risk/reward heat management. Boost chaining from Burnout (must take risks while boosting to maintain it).

### Design Philosophy
From Episode I: Racer - boost was binary and risky (engines could explode). From Burnout - boost chains reward aggressive driving. We combine both: boost generates heat, heat is dangerous, but risky actions COOL you down.

**The Loop:**
1. Boost to go fast (generates heat)
2. Heat is dangerous (too hot = engine damage/explosion)
3. Risky actions cool you down (near-misses, drifts, drafting)
4. This creates a "flow state" where skilled players chain boosts indefinitely

---

## Work Objectives

### Core Objective
Implement a boost/heat system that rewards skilled aggressive play.

### Concrete Deliverables
- Heat meter (0-100%, visual + audio feedback)
- Boost activation (hold button = boost while heat allows)
- Heat generation while boosting
- Cooldown actions (near-miss, drift angle, drafting)
- Overheat consequences (engine stutter, damage, explosion)

### Definition of Done
- [ ] Boost feels powerful and risky
- [ ] Heat management creates tension
- [ ] Skilled play enables indefinite boost chains
- [ ] Overheat is punishing but recoverable

### Must NOT Have
- Boost that trivializes normal racing
- Heat system that's too forgiving (no risk)
- Heat system that's too punishing (no reward)
- Cooldown mechanics that feel random/unclear

---

## TODOs

### Heat State Management

- [ ] 1. Create boost/heat store

  **What to do**:
  - Create `src/game/stores/boostStore.ts`
  - Track: heat (0-1), boostActive, overheatState
  - Actions: addHeat, cooldown, startBoost, stopBoost, overheat

  **State shape**:
  ```typescript
  {
    heat: number,           // 0-1, current heat level
    boostActive: boolean,   // currently boosting
    overheatState: 'normal' | 'warning' | 'critical' | 'exploded',
    boostFuel: number,      // optional: limited boost resource
  }
  ```

  **Acceptance Criteria**:
  - [ ] Store exports heat, boostActive, overheatState
  - [ ] Actions properly update state
  - [ ] Components can subscribe to state changes

- [ ] 2. Heat generation while boosting

  **What to do**:
  - When boost held, add heat per second
  - Heat rate: ~15-20% per second of boosting
  - Heat naturally dissipates slowly when not boosting (~3% per second)

  **Tuning**:
  ```typescript
  HEAT_GAIN_RATE: 0.18,      // per second while boosting
  HEAT_DECAY_RATE: 0.03,     // per second natural cooling
  ```

  **Acceptance Criteria**:
  - [ ] Heat rises while boosting
  - [ ] Heat falls slowly when not boosting
  - [ ] Can't boost indefinitely without cooldown actions

---

### Boost Mechanics

- [ ] 3. Boost input and speed modifier

  **What to do**:
  - Add boost key to controls (Shift or Space)
  - While boosting: multiply max speed by 1.3-1.5x
  - Boost disabled when heat >= 95%

  **Integration**:
  - Modify `PodracerController.tsx` TUNING
  - Add `boostMultiplier` to speed calculation

  **Acceptance Criteria**:
  - [ ] Holding boost key increases max speed
  - [ ] Boost cuts off at critical heat
  - [ ] Speed returns to normal when boost released

- [ ] 4. Boost visual feedback

  **What to do**:
  - Engine glow intensifies during boost
  - Exhaust particles increase dramatically
  - Speed lines appear at lower threshold during boost
  - Screen effects intensify (FOV, aberration)

  **Acceptance Criteria**:
  - [ ] Clear visual difference between normal and boost
  - [ ] Feels MORE intense than max normal speed

---

### Heat Feedback

- [ ] 5. Heat meter UI

  **What to do**:
  - Create `src/game/ui/HeatMeter.tsx`
  - Vertical or arc meter showing heat level
  - Color transitions: blue (cold) → yellow (warm) → orange (hot) → red (critical)
  - Pulsing/flashing at critical levels

  **Acceptance Criteria**:
  - [ ] Heat level clearly readable at a glance
  - [ ] Color communicates danger level
  - [ ] Warning state is unmissable

- [ ] 6. Heat audio feedback

  **What to do**:
  - Add heat warning beep/tone at 70%+
  - Increase urgency (pitch/rate) as heat rises
  - Critical alarm at 90%+

  **Acceptance Criteria**:
  - [ ] Audio warning before visual overload
  - [ ] Can "hear" heat level without looking

- [ ] 7. Engine visual heat state

  **What to do**:
  - Engine mesh emissive color based on heat
  - Cool: normal → Hot: orange glow → Critical: red/white glow
  - Add heat shimmer particles at high heat

  **Acceptance Criteria**:
  - [ ] Engines visually show heat level
  - [ ] Looks like engines are straining

---

### Cooldown Mechanics

- [ ] 8. Drift cooldown

  **What to do**:
  - Track drift angle (difference between velocity and facing)
  - While drifting > 15°, apply cooldown per second
  - Higher drift angle = more cooling

  **Formula**:
  ```typescript
  driftAngle = abs(velocityAngle - facingAngle)
  if (driftAngle > 15°) {
    cooldown = (driftAngle / 90) * DRIFT_COOL_RATE
  }
  ```

  **Acceptance Criteria**:
  - [ ] Drifting cools the engine
  - [ ] Harder drifts cool more
  - [ ] Encourages aggressive cornering while boosting

- [ ] 9. Near-miss cooldown

  **What to do**:
  - Detect when passing close to obstacles/walls
  - Award instant cooldown burst for near-misses
  - Cooldown amount based on proximity and speed

  **Detection**:
  - Raycast or sphere overlap check
  - "Near" = within 2-3 units of collision

  **Acceptance Criteria**:
  - [ ] Passing close to obstacles gives cooldown
  - [ ] Closer = more cooldown
  - [ ] Rewards threading the needle

- [ ] 10. Cooldown visual/audio feedback

  **What to do**:
  - Flash/pulse when cooldown triggered
  - Satisfying "whoosh" or "vent" sound
  - Heat meter shows cooldown tick visually

  **Acceptance Criteria**:
  - [ ] Player knows when cooldown happened
  - [ ] Feels rewarding, encourages the behavior

---

### Overheat Consequences

- [ ] 11. Overheat states

  **What to do**:
  - 70%: Warning (audio cue, visual warning)
  - 85%: Critical (loud alarm, engine sputtering)
  - 95%: Boost disabled (can't boost until <70%)
  - 100%: Engine blowout (temporary speed loss, damage)

  **Acceptance Criteria**:
  - [ ] Clear escalation of consequences
  - [ ] Reaching 100% is punishing but not race-ending
  - [ ] Recovery is possible

- [ ] 12. Engine blowout effect

  **What to do**:
  - At 100% heat: explosion particle burst
  - Speed drops to 50% for 2-3 seconds
  - Heat rapidly drops during blowout
  - Engine visually damaged/smoking after

  **Acceptance Criteria**:
  - [ ] Blowout is dramatic and punishing
  - [ ] Player can recover and continue
  - [ ] Teaches player to manage heat

---

## Task Dependencies

```
[1. Boost store] 
    ├── [2. Heat generation]
    ├── [3. Boost mechanics]
    ├── [5. Heat meter UI]
    ├── [6. Heat audio]
    └── [7. Engine heat visuals]

[3. Boost mechanics]
    └── [4. Boost visuals]

[1. Boost store]
    ├── [8. Drift cooldown]
    ├── [9. Near-miss cooldown]
    └── [10. Cooldown feedback]

[2. Heat generation]
    └── [11. Overheat states]
        └── [12. Blowout effect]
```

## Parallelization

| Group | Tasks | Reason |
|-------|-------|--------|
| A | 1 | Foundation - must be first |
| B | 2, 3 | Core mechanics after store |
| C | 4, 5, 6, 7 | Feedback systems - parallel after B |
| D | 8, 9, 10 | Cooldown mechanics - parallel after B |
| E | 11, 12 | Overheat - after heat generation works |

---

## Tuning Values (Starting Point)

```typescript
const BOOST = {
  speedMultiplier: 1.4,       // 40% faster during boost
  heatGainRate: 0.18,         // 18% heat per second
  heatDecayRate: 0.03,        // 3% natural cooling per second
  
  warningThreshold: 0.7,      // 70% - audio warning
  criticalThreshold: 0.85,    // 85% - loud alarm, sputtering
  disableThreshold: 0.95,     // 95% - boost cuts out
  blowoutThreshold: 1.0,      // 100% - explosion
  
  driftCoolRate: 0.15,        // per second at max drift
  driftMinAngle: 15,          // degrees before drift counts
  
  nearMissCoolAmount: 0.08,   // instant cooldown per near-miss
  nearMissDistance: 2.5,      // units to count as near-miss
  
  blowoutSpeedPenalty: 0.5,   // 50% speed during blowout
  blowoutDuration: 2.5,       // seconds
};
```

---

## Commit Strategy

| After Task | Message |
|------------|---------|
| 1, 2, 3 | `feat: boost system with heat generation` |
| 4, 5, 6, 7 | `feat: boost/heat visual and audio feedback` |
| 8, 9, 10 | `feat: cooldown mechanics (drift, near-miss)` |
| 11, 12 | `feat: overheat states and engine blowout` |

---

## Success Criteria

### Verification
- [ ] Boost feels powerful and tempting
- [ ] Heat creates genuine tension
- [ ] Drift and near-miss cooldowns are satisfying
- [ ] Skilled play enables 30+ second boost chains
- [ ] Blowout is punishing but fair

### The Flow Test
Can a skilled player chain boost → drift → boost → near-miss → boost indefinitely?
Does it FEEL like you're riding the edge of disaster?

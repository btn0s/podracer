# Learnings - Layer 1: Juice & Feel

## Conventions & Patterns


## Camera Juice Implementation (Tasks 1-3)

### Dynamic FOV
- FOV range: 60 (rest) to 95 (max speed) - provides strong speed perception
- Use exponential smoothing (`1 - Math.exp(-smoothing * delta)`) for frame-rate independent lerp
- Must call `camera.updateProjectionMatrix()` after changing FOV
- FOV changes outside chase camera block so it works even during orbit

### Speed-Based Camera Distance
- 20% pullback at max speed (`chaseDistanceMaxMultiplier: 1.2`)
- Lerp multiplier based on speedRatio, then apply to base distance
- Combined with FOV creates strong "tunnel vision" effect at speed

### Camera Shake
- Simplex noise is essential - random jitter looks terrible
- Squared speedRatio (`speedRatio * speedRatio`) for exponential ramp-up
- Very small amplitude (0.04 units) - shake should be felt, not seen
- Apply shake AFTER lerp, BEFORE lookAt
- Threshold check (`> 0.001`) prevents micro-jitter at low speeds

### Technical Notes
- `PerspectiveCamera` import needed for instanceof check
- Inline simplex2D function avoids external dependency
- All smoothing uses exponential decay for consistent feel across framerates
- speedRatio already calculated at line 115, reuse it

### Tuning Values That Worked
```
restFOV: 60
maxSpeedFOV: 95
fovSmoothing: 4
chaseDistanceMaxMultiplier: 1.2
shakeAmplitude: 0.04
shakeFrequency: 8
```

## Post-Processing Pipeline (Task 4)

### Package Setup
- `@react-three/postprocessing` v3.0.4 with `postprocessing` v6.38.2
- Both packages required - postprocessing provides BlendFunction enum

### SpeedEffects Component Pattern
- Dedicated component wraps EffectComposer for clean separation
- Placed in GameWorld after scene content (inside Canvas)
- Accesses speedRatio via zustand store selector

### Zustand for Speed State
- Zustand already in project dependencies - no new deps needed
- Store pattern: `useSpeedStore((state) => state.speedRatio)` for selective subscription
- No re-renders on state change - critical for 60fps R3F
- PodracerController writes, SpeedEffects reads

### EffectComposer Requirements
- Must have at least one child effect (empty children causes TS error)
- Noise effect with near-zero opacity used as placeholder
- Effects can dynamically adjust based on speedRatio

### File Structure
```
src/game/
├── stores/
│   └── speedStore.ts      # Zustand store for speed state
├── components/
│   └── SpeedEffects.tsx   # EffectComposer wrapper
├── Scene.tsx              # Imports SpeedEffects
└── PodracerController.tsx # Writes speedRatio to store
```

## Speed Effects Implementation (Tasks 5-7)

### Motion Blur (Task 5)
- `postprocessing` library does NOT have motion blur (marked NYI)
- Created custom RadialBlurEffect using GLSL shader
- Radial blur samples along direction from center, creating zoom/speed sensation
- 8 samples with weighted averaging for smooth result
- Intensity 0-0.8 based on speedRatio (0.8 max prevents nausea)
- Early exit when intensity < 0.001 for performance

### Custom Effect Pattern
```tsx
class RadialBlurEffectImpl extends Effect {
  constructor({ intensity = 0.0, center = new Vector2(0.5, 0.5) } = {}) {
    super("RadialBlurEffect", fragmentShader, {
      blendFunction: BlendFunction.NORMAL,
      uniforms: new Map<string, Uniform<unknown>>([
        ["intensity", new Uniform(intensity)],
        ["center", new Uniform(center)],
      ]),
    });
  }
}
```
- Must use `Map<string, Uniform<unknown>>` for mixed uniform types
- Update uniforms in useFrame for dynamic values
- Wrap in forwardRef component with useMemo for effect instance

### Chromatic Aberration (Task 6)
- `offset` prop takes Vector2 for x/y color displacement
- `radialModulation={true}` applies effect more at edges (perfect for speed)
- `modulationOffset={0.5}` controls radial falloff
- Offset range: 0-0.005 (very subtle - higher causes eye strain)

### Vignette (Task 7)
- `offset` controls vignette size (smaller = tighter)
- `darkness` controls intensity (0-1 range)
- Base darkness 0.2 always present for cinematic feel
- Max darkness 0.5 at full speed (higher obscures track)
- `eskil={false}` uses standard vignette technique

### Smoothing Pattern
- All effects use smoothed speedRatio via useRef
- Exponential smoothing: `1 - Math.exp(-3 * delta)`
- Prevents jarring transitions when speed changes rapidly
- Same pattern as camera effects for consistency

### Tuning Values That Worked
```
radialBlurIntensity: speedRatio * 0.8
chromaticOffset: speedRatio * 0.005
vignetteDarkness: 0.2 + speedRatio * 0.3
vignetteOffset: 0.3 + speedRatio * 0.2
```

## Audio Manager Infrastructure (Task 8)

### Web Audio API Fundamentals
- AudioContext must be created/resumed on user interaction (autoplay policy)
- Context states: "suspended" (default), "running" (after interaction), "closed"
- Listen for click/keydown/touchstart to resume suspended context
- Remove event listeners after first successful resume

### Audio Graph Structure
```
AudioBufferSourceNode → GainNode → MasterGainNode → AudioContext.destination
```
- Each sound gets its own source + gain for independent volume/pitch control
- Master gain allows global volume control
- Source nodes are one-shot - create new one for each play

### Pitch Control
- `playbackRate` property on AudioBufferSourceNode
- 1.0 = normal, 2.0 = octave up, 0.5 = octave down
- Use `linearRampToValueAtTime` for smooth pitch transitions

### Volume Control
- GainNode.gain for per-sound volume
- Use `linearRampToValueAtTime` for smooth fades
- Clamp values to 0-1 range

### Buffer Caching
- Decode audio once, cache AudioBuffer
- Reuse buffer for multiple plays of same sound
- Significant performance improvement for repeated sounds

### Singleton Pattern
- Single AudioManager instance shared across app
- React hook wraps singleton for component access
- Don't dispose on component unmount - persist across navigation

### File Structure
```
src/game/audio/
├── AudioManager.ts  # Core Web Audio API wrapper
├── useAudio.ts      # React hook for component access
└── index.ts         # Clean exports
```

## Engine Audio & Wind Noise (Tasks 9-10)

### Placeholder Sound Generation
- OscillatorNode for engine layers (no audio files needed for prototyping)
- Sawtooth wave type gives richer engine sound than sine
- White noise buffer for wind (generate once, loop forever)
- BiquadFilterNode with bandpass for wind shaping

### Audio Graph for Engine
```
OscillatorNode → GainNode → MasterGainNode → AudioContext.destination
(x3 layers: idle, mid, high)
```

### Audio Graph for Wind
```
AudioBufferSourceNode (noise) → BiquadFilterNode (bandpass) → GainNode → MasterGainNode
```

### Crossfade Formulas
```
idle:  1 - speedRatio (fades out as speed increases)
mid:   4 * s * (1 - s) (bell curve peaking at 0.5)
high:  speedRatio (fades in as speed increases)
wind:  speedRatio² (quadratic for natural feel)
```

### Pitch Modulation
- Each engine layer has pitch range multiplier (1.2, 1.4, 1.6)
- Frequency increases with speed: `baseFreq * (1 + s * (pitchRange - 1))`
- Creates rising engine whine effect

### Wind Filter Dynamics
- Bandpass filter frequency opens with speed
- Range: 200 Hz (rest) to 2000 Hz (max speed)
- Q value 0.5 for wide band (not too resonant)

### Volume Smoothing
- Same exponential smoothing pattern as visual effects
- `1 - Math.exp(-smoothing * delta)` for frame-rate independence
- Smoothing factor 6-8 prevents pops/clicks during rapid speed changes
- Apply smoothing to both speedRatio AND individual volumes

### Initialization Pattern
- Check `audioManager.isReady()` before creating nodes
- Poll with setInterval(100ms) until context is ready
- Create all nodes in single init function
- Store refs for cleanup on unmount

### Cleanup
- Stop oscillators/sources before disconnect
- Wrap in try/catch (nodes may already be stopped)
- Clear refs to prevent memory leaks
- Reset isInitialized flag

### Tuning Values That Worked
```
Engine:
  idleFreq: 100 Hz
  midFreq: 250 Hz
  highFreq: 500 Hz
  masterVolume: 0.15 (conservative to avoid fatigue)
  volumeSmoothing: 8

Wind:
  maxVolume: 0.12
  minFilterFreq: 200 Hz
  maxFilterFreq: 2000 Hz
  volumeSmoothing: 6
```

### Key Insight
- All 3 engine layers play simultaneously at all times
- Only volumes change - no starting/stopping sounds
- This prevents any audio pops from source node lifecycle
- Same approach for wind - always playing, just volume 0 at rest

## Exhaust Particles & Speed Lines (Tasks 11-12)

### Particle System Architecture
- Custom BufferGeometry with Points for high-performance particles
- Particle pool pattern: pre-allocate all particles, recycle dead ones
- Hide dead particles at y=-1000 instead of removing from buffer
- Separate Float32Arrays for positions, velocities, lifetimes, sizes, colors

### Shader-Based Particles
- Custom ShaderMaterial for point sprites with glow effect
- Additive blending (`THREE.AdditiveBlending`) for fire/glow look
- `depthWrite: false` prevents z-fighting with scene
- Point size attenuation: `size * (300.0 / -mvPosition.z)`
- Soft circle via `smoothstep` on distance from center

### Exhaust Particle Behavior
- Emit from behind engines (z offset -2.2 from engine position)
- Velocity: mostly backward (-z) with slight spread and upward drift
- Speed scales emission rate (faster = more particles)
- Speed scales particle velocity (faster = longer trails)
- Color fades from orange (hue 0.08) to red (hue 0.02) over lifetime
- Size shrinks with lifetime for natural fade-out

### Speed Lines Implementation
- Screen-space effect using normalized device coordinates (-1 to 1)
- Lines radiate from center outward (converging toward movement)
- Only visible above 70% speed threshold
- Opacity = (speedRatio - 0.7) / 0.3 for smooth fade-in
- Each line has random angle, radius, and animation speed
- Lines grow longer as speed increases

### Speed Lines Shader
- Vertex shader passes position directly (already in NDC)
- Fragment shader fades alpha along line length (vUv.x)
- Additive blending for subtle glow effect
- `depthTest: false` ensures always visible
- `frustumCulled={false}` prevents culling of screen-space geometry

### Integration Points
- ExhaustParticles added inside meshGroupRef (follows podracer rotation)
- SpeedLines added to Scene alongside SpeedEffects (screen-space)
- Both access speedRatio via zustand store selector

### Tuning Values That Worked
```
Exhaust:
  particleCount: 60
  lifetime: 0.6s
  emitRateMin: 0.05s (at rest)
  emitRateMax: 0.015s (at max speed)
  baseVelocityZ: -8 to -20 (scales with speed)
  hue: 0.08 (orange) fading to 0.02 (red)

Speed Lines:
  lineCount: 40
  speedThreshold: 0.7
  lineLengthMin: 0.1
  lineLengthMax: 0.4
  radiusRange: 0.3 to 0.8
```

### Key Insights
- Particle pool avoids garbage collection spikes
- Screen-space effects need `frustumCulled={false}`
- Additive blending makes effects feel ethereal/glowy
- Threshold-based activation prevents visual noise at low speeds
- Both effects enhance speed perception without obscuring track

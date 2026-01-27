# Architectural Decisions - Layer 1: Juice & Feel


## Post-Processing Speed State Sharing (Task 4)

### Decision: Zustand over React Context

**Chosen**: Zustand store for sharing speedRatio between PodracerController and SpeedEffects

**Alternatives Considered**:
1. React Context - Would cause re-renders on every frame when speedRatio updates
2. Ref forwarding - Complex prop drilling through component tree
3. Global variable - Works but not React-idiomatic

**Rationale**:
- Zustand already in project dependencies (no new deps)
- Selector pattern prevents re-renders: `useSpeedStore((s) => s.speedRatio)`
- Works seamlessly with R3F's useFrame (no React lifecycle issues)
- Clean separation: controller writes, effects read
- Easy to extend for other speed-reactive systems later

**Trade-offs**:
- Slight indirection vs direct prop passing
- Store must be updated every frame (minimal overhead)

## Audio System Architecture (Task 8)

### Decision: Web Audio API over Howler.js

**Chosen**: Native Web Audio API with custom AudioManager class

**Alternatives Considered**:
1. Howler.js - Simpler API, handles cross-browser issues, but adds dependency
2. Three.js Audio - Built into Three.js, but less control over audio graph
3. Tone.js - Powerful but overkill for game audio

**Rationale**:
- No additional dependencies (Web Audio API is native)
- Full control over audio graph for engine crossfading (tasks 9-10)
- Direct access to AudioContext for advanced features (filters, analyzers)
- Better performance - no abstraction layer overhead
- Pitch control via playbackRate essential for engine RPM simulation

**Trade-offs**:
- More boilerplate than Howler.js
- Must handle browser quirks manually (autoplay policy)
- No built-in sprite support (not needed for this use case)

### Decision: Singleton AudioManager

**Chosen**: Single AudioManager instance exported from module

**Rationale**:
- Only one AudioContext should exist per page (browser limitation)
- Sounds persist across component mounts/unmounts
- Buffer cache shared across all components
- Simpler than React Context for non-React code access

**Trade-offs**:
- Global state (acceptable for audio)
- Must manually dispose if needed (rare)

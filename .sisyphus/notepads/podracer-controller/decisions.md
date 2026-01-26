# Architectural Decisions - Podracer Controller

## [2026-01-26] Core Architecture

### Physics Approach: Rolling Sphere (CHOSEN)
- **Decision**: Use invisible BallCollider + visible mesh following pattern
- **Rationale**: Simpler than raycast hover (~100 lines vs 300+), proven pattern from Marble Run Game
- **Alternative rejected**: Raycast hover system (too complex for V1)

### Movement Model: Impulse-Based
- **Decision**: Use `applyImpulse()` and `applyTorqueImpulse()`, NOT `setLinvel()`
- **Rationale**: Arcade-responsive feel, natural interaction with physics
- **Speed limit**: Drag-based via `linearDamping`, not clamped

### Visual Cables: Verlet Integration
- **Decision**: Visual-only cables using verlet chain + CatmullRomCurve3
- **Rationale**: Physics-based cables add complexity without gameplay benefit
- **Rendering**: TubeGeometry with 8-10 segments per cable

### Input System: Zustand State
- **Decision**: Zustand for input state management
- **Rationale**: Lightweight, works well with R3F patterns
- **Supported**: Keyboard (WASD) + Gamepad (left stick)

### Camera: Drei Utilities
- **Decision**: Use @react-three/drei camera helpers
- **Rationale**: Don't reinvent the wheel, proven patterns
- **Offset**: ~(-15, 8, 0) local space behind podracer

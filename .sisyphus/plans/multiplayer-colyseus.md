# Multiplayer Podracer with Colyseus - Phase 1 (MVP)

## Context

### Original Request
Add multiplayer to an existing podracer game using Colyseus with server-authoritative approach. User wants the "standard, normal" implementation for a racing game.

### Interview Summary
**Key Discussions**:
- Player count: Up to 8 players per room
- Collision: Full player-to-player collision (server-resolved)
- Matchmaking: Private rooms only (share room codes with friends)
- Lobby/Race: Deferred to Phase 2/3 (MVP = just see players)
- Track: Currently free roam (no start/finish yet)
- Physics: Hybrid (client-predicted local, server-authoritative remote)

**Research Findings**:
- Colyseus official R3F racing example: `github.com/colyseus/react-racing-game`
- Recommended schema: `AxisData` (x,y,z,w) + `Player` (position, rotation, game state)
- Interpolation: `Vector3.lerp(target, 0.2)` per frame for smooth 60fps from 20Hz server
- Server broadcasts at 50ms intervals (default patch rate)

### Gap Analysis (Self-Review)
**Addressed Gaps**:
- Reconnection: Use Colyseus 0.17's `onDrop` with 20s window
- Room cleanup: Default Colyseus disposal on empty
- Spawn positions: Randomized to avoid overlap
- Collision without server Rapier: Lightweight sphere-sphere detection + impulse

---

## Work Objectives

### Core Objective
Enable multiple players (up to 8) to see each other moving in real-time with physics collision, using Colyseus for networking with a hybrid client-predicted/server-authoritative model.

### Concrete Deliverables
1. Monorepo structure: `apps/web`, `apps/server`, `packages/shared`
2. Colyseus server with `GameRoom` handling up to 8 players
3. Shared TypeScript schema: `Player`, `AxisData`, `GameRoomState`
4. Client networking layer: connect, create room, join room by code
5. Local player state sync: send position/rotation to server
6. Remote player rendering with interpolation
7. Server-resolved player collision
8. Minimal UI: room code display, connected players count, join/create buttons

### Definition of Done
- [ ] `pnpm dev` starts both web (3000) and server (2567)
- [ ] Player A creates room, sees room code
- [ ] Player B joins with room code, both see each other
- [ ] Both players can fly around and see each other's position update smoothly
- [ ] When players collide, both are pushed apart (server-resolved)
- [ ] Disconnection is handled gracefully (other players see them disappear)

### Must Have
- Real-time position sync at 20Hz minimum
- Smooth interpolation (no teleporting/jitter)
- Room code sharing for private games
- Player collision response
- Works with 2-8 players

### Must NOT Have (Guardrails)
- ❌ No race logic (start/finish, laps, positions) - Phase 2
- ❌ No lobby ready-up or countdown - Phase 3
- ❌ No public matchmaking - out of scope
- ❌ No server-side Rapier physics (too complex) - lightweight collision only
- ❌ No authentication/accounts - anonymous sessions only
- ❌ No persistence - rooms are ephemeral
- ❌ No over-engineering the collision system
- ❌ No custom interpolation buffers - simple lerp is sufficient

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: NO
- **User wants tests**: NO (Manual testing only)
- **Framework**: None

### Manual QA Procedure
For each task, verification involves:
1. Open two browser windows side-by-side (or two different browsers)
2. Perform the test steps in each window
3. Verify both windows show expected behavior
4. Document any issues found

### Evidence Required
- Visual confirmation in two browser windows
- Console logs showing connection status
- Network tab showing WebSocket messages

---

## Task Flow

```
[1] Monorepo Setup
      ↓
[2] Shared Schema ←──────────────────┐
      ↓                              │
[3] Colyseus Server ─────────────────┤
      ↓                              │
[4] Client Network Layer ────────────┘
      ↓
[5] Local Player Sync
      ↓
[6] Remote Player Rendering
      ↓
[7] Server Collision Detection
      ↓
[8] Minimal UI
      ↓
[9] Integration Testing
```

## Parallelization

| Group | Tasks | Reason |
|-------|-------|--------|
| A | 2, 3 | Schema and server can be built together once monorepo exists |
| B | 5, 6 | Local sync and remote rendering are independent |

| Task | Depends On | Reason |
|------|------------|--------|
| 2 | 1 | Need monorepo structure for shared package |
| 3 | 1, 2 | Server needs monorepo and imports schema |
| 4 | 1, 2, 3 | Client needs schema and server to connect to |
| 5 | 4 | Sync needs connection established |
| 6 | 4 | Remote rendering needs state from server |
| 7 | 5, 6 | Collision needs both players syncing |
| 8 | 4 | UI needs room state from client |
| 9 | ALL | Final integration requires all pieces |

---

## TODOs

### Task 1: Monorepo Setup

**What to do**:
- Initialize pnpm workspace at project root
- Move existing Next.js app to `apps/web/`
- Create `apps/server/` for Colyseus server
- Create `packages/shared/` for common types
- Configure TypeScript paths for cross-package imports
- Add root scripts to run both apps

**Must NOT do**:
- Don't change any existing game logic
- Don't add unnecessary tooling (no Turborepo, keep it simple)

**Parallelizable**: NO (foundation for everything else)

**References**:

**Pattern References**:
- `package.json` (lines 1-43) - Current dependencies, scripts to preserve
- `tsconfig.json` - Current TypeScript config to extend

**External References**:
- pnpm workspaces: https://pnpm.io/workspaces
- Colyseus monorepo pattern from research: apps/web + apps/server + packages/shared

**Acceptance Criteria**:

**Manual Verification**:
- [ ] Run `pnpm install` at root → installs all workspace dependencies
- [ ] Run `pnpm --filter web dev` → Next.js starts on port 3000
- [ ] Existing game still works exactly as before (fly around, heat system works)
- [ ] `apps/server/` directory exists with package.json
- [ ] `packages/shared/` directory exists with package.json
- [ ] TypeScript recognizes imports from `@podracer/shared` in both apps

**Commit**: YES
- Message: `chore: restructure as pnpm monorepo`
- Files: `pnpm-workspace.yaml`, `package.json`, `apps/*/`, `packages/*/`

---

### Task 2: Shared State Schema

**What to do**:
- Create `@podracer/shared` package with TypeScript config
- Define `AxisData` schema class (x, y, z, w for quaternions)
- Define `Player` schema class:
  - `sessionId: string`
  - `position: AxisData`
  - `rotation: AxisData` (quaternion)
  - `heat: number`
  - `speedRatio: number`
  - `isBoosting: boolean`
  - `playerState: string` (alive/dying/respawning/immune)
- Define `GameRoomState` with `MapSchema<Player>`
- Export TypeScript types for client use
- Export schema classes for server use

**Must NOT do**:
- Don't add fields beyond what's in current gameStore (no over-engineering)
- Don't add velocity (position + delta time is sufficient for interpolation)

**Parallelizable**: YES (with Task 3 after Task 1)

**References**:

**Pattern References**:
- `src/game/stores/gameStore.ts` - Source of truth for player state fields
- Colyseus racing game schema: `github.com/colyseus/react-racing-game/blob/main/server/src/rooms/schema/MyRoomState.ts`

**API/Type References**:
- `@colyseus/schema` decorators: `@type()`, `Schema`, `MapSchema`

**External References**:
- Colyseus schema docs: https://docs.colyseus.io/state/schema/

**Acceptance Criteria**:

**Manual Verification**:
- [ ] `packages/shared/src/index.ts` exports `Player`, `AxisData`, `GameRoomState`
- [ ] TypeScript compiles without errors: `pnpm --filter shared build`
- [ ] Can import in server: `import { GameRoomState } from '@podracer/shared'`
- [ ] Can import types in client: `import type { Player } from '@podracer/shared'`

**Commit**: YES
- Message: `feat(shared): add Colyseus state schema for multiplayer`
- Files: `packages/shared/`

---

### Task 3: Colyseus Server Setup

**What to do**:
- Initialize `apps/server` with TypeScript and Colyseus dependencies
- Create server entry point with Express + Colyseus
- Create `GameRoom` class extending `Room<GameRoomState>`:
  - `maxClients = 8`
  - `onCreate`: Initialize state, set up message handlers
  - `onJoin`: Create player at random spawn position, add to state
  - `onLeave`: Remove player from state
  - `onDrop`: Allow 20s reconnection window (Colyseus 0.17)
  - `onMessage('movement')`: Update player position/rotation
- Add `pnpm dev` script for hot reload
- Add CORS config for localhost:3000

**Must NOT do**:
- Don't implement collision detection yet (Task 7)
- Don't add game logic (race start, finish)
- Don't add authentication

**Parallelizable**: YES (with Task 2 after Task 1)

**References**:

**Pattern References**:
- Colyseus racing game room: `github.com/colyseus/react-racing-game/blob/main/server/src/rooms/MyRoom.ts`

**API/Type References**:
- `packages/shared` - Import `GameRoomState`, `Player`, `AxisData`

**External References**:
- Colyseus room lifecycle: https://docs.colyseus.io/server/room/
- Colyseus with TypeScript: https://docs.colyseus.io/getting-started/typescript/

**Acceptance Criteria**:

**Manual Verification**:
- [ ] `pnpm --filter server dev` → Server starts on port 2567
- [ ] Console shows: "Colyseus server listening on ws://localhost:2567"
- [ ] Open browser to `http://localhost:2567` → Shows Colyseus playground (if enabled) or 404
- [ ] Check `apps/server/src/rooms/GameRoom.ts` exists with all lifecycle methods

**Commit**: YES
- Message: `feat(server): add Colyseus game server with room lifecycle`
- Files: `apps/server/`

---

### Task 4: Client Network Layer

**What to do**:
- Add `colyseus.js` dependency to web app
- Create `src/game/network/client.ts`:
  - Initialize Colyseus client pointing to `ws://localhost:2567`
  - Export `createRoom()` → returns room + room code
  - Export `joinRoom(code)` → joins existing room
  - Export `leaveRoom()` → disconnect gracefully
- Create `src/game/network/useRoom.ts` React hook:
  - Manages connection state (disconnected/connecting/connected)
  - Exposes room instance for message sending
  - Handles `onAdd`/`onRemove` for player list
  - Returns `players` Map, `roomCode`, `isConnected`
- Create `src/game/stores/networkStore.ts` Zustand store:
  - Store remote player states (position, rotation, heat, etc.)
  - Updated by useRoom hook on state changes
- Add environment variable for server URL

**Must NOT do**:
- Don't modify PodracerController yet (Task 5)
- Don't render remote players yet (Task 6)
- Don't add UI components yet (Task 8)

**Parallelizable**: NO (needs Tasks 1-3)

**References**:

**Pattern References**:
- `src/game/stores/gameStore.ts` - Pattern for Zustand store structure
- Colyseus React integration: `github.com/colyseus/react-racing-game/blob/main/src/App.tsx`

**API/Type References**:
- `packages/shared` - `Player` type for TypeScript
- `colyseus.js` - `Client`, `Room` classes

**External References**:
- Colyseus JavaScript client: https://docs.colyseus.io/getting-started/javascript-client/
- State callbacks: https://docs.colyseus.io/state/schema/#client-side

**Acceptance Criteria**:

**Manual Verification**:
- [ ] Import `{ useRoom }` in Scene.tsx without errors
- [ ] Call `createRoom()` → console shows "Connected to room: [code]"
- [ ] Server console shows "Player joined: [sessionId]"
- [ ] Call `leaveRoom()` → server shows "Player left: [sessionId]"
- [ ] `networkStore` updates when player joins/leaves (check React DevTools)

**Commit**: YES
- Message: `feat(web): add Colyseus client and network hooks`
- Files: `apps/web/src/game/network/`, `apps/web/src/game/stores/networkStore.ts`

---

### Task 5: Local Player State Sync

**What to do**:
- Modify `PodracerController.tsx` to send state to server:
  - In `useFrame`, after physics update, extract world position/rotation
  - Send `movement` message to room with position, rotation, heat, speedRatio, isBoosting, playerState
  - Throttle to ~20Hz (every 3rd frame at 60fps) to match server tick rate
- Use `useRoom` hook to get room instance
- Handle disconnection gracefully (don't send if not connected)

**Must NOT do**:
- Don't change local physics behavior
- Don't implement reconciliation (keep it simple for MVP)
- Don't send more data than necessary

**Parallelizable**: YES (with Task 6, both need Task 4)

**References**:

**Pattern References**:
- `src/game/PodracerController.tsx` (lines 1-200+) - Current useFrame loop structure
- Colyseus racing game Chassis.tsx: sending movement data pattern

**API/Type References**:
- `room.send('movement', data)` - Colyseus message API
- `chassis.current.getWorldPosition(_position)` - Three.js world position extraction

**External References**:
- Three.js Object3D: https://threejs.org/docs/#api/en/core/Object3D.getWorldPosition

**Acceptance Criteria**:

**Manual Verification**:
- [ ] Open browser with game, connect to room
- [ ] Fly around in game
- [ ] Server logs show movement messages arriving (add console.log temporarily)
- [ ] Player state in server room updates (position changes as you fly)
- [ ] No performance degradation (still 60fps)
- [ ] Network tab shows WebSocket messages at ~20Hz

**Commit**: YES
- Message: `feat(web): sync local player state to server`
- Files: `apps/web/src/game/PodracerController.tsx`

---

### Task 6: Remote Player Rendering

**What to do**:
- Create `src/game/components/RemotePodracer.tsx`:
  - Receives `player: Player` prop with server state
  - Uses `useFrame` to interpolate toward `player.position` with lerp(0.2)
  - Uses `slerp(0.2)` for quaternion rotation
  - Renders simplified podracer mesh (can reuse existing model)
  - Shows visual indicators: boost flames, heat glow (based on player state)
- Create `src/game/components/RemotePlayerList.tsx`:
  - Uses `useNetworkStore` to get remote players
  - Filters out local player (by sessionId)
  - Renders `<RemotePodracer>` for each
- Add `<RemotePlayerList>` to Scene.tsx inside Physics world

**Must NOT do**:
- Don't add remote player to physics simulation yet (Task 7)
- Don't over-engineer the remote mesh (simple is fine)
- Don't implement extrapolation (lerp is sufficient)

**Parallelizable**: YES (with Task 5, both need Task 4)

**References**:

**Pattern References**:
- `src/game/PodracerController.tsx` - Podracer mesh structure to replicate
- `src/game/components/` - Existing component patterns
- Colyseus racing OpponentChassis.tsx: interpolation pattern

**API/Type References**:
- `Vector3.lerp(target, alpha)` - Three.js interpolation
- `Quaternion.slerp(target, alpha)` - Quaternion interpolation
- `networkStore` - Remote player states

**External References**:
- Three.js Vector3.lerp: https://threejs.org/docs/#api/en/math/Vector3.lerp
- Three.js Quaternion.slerp: https://threejs.org/docs/#api/en/math/Quaternion.slerp

**Acceptance Criteria**:

**Manual Verification (TWO BROWSERS)**:
- [ ] Browser A creates room, flies around
- [ ] Browser B joins same room code
- [ ] Browser A sees Browser B's podracer appear
- [ ] Browser B sees Browser A's podracer appear
- [ ] Movement is smooth (no teleporting/jitter)
- [ ] When either player flies, the other sees smooth interpolated movement
- [ ] Boost flames visible when remote player boosts
- [ ] Disconnect one browser → other sees podracer disappear

**Commit**: YES
- Message: `feat(web): render remote players with interpolation`
- Files: `apps/web/src/game/components/RemotePodracer.tsx`, `apps/web/src/game/components/RemotePlayerList.tsx`, `apps/web/src/game/Scene.tsx`

---

### Task 7: Server Collision Detection

**What to do**:
- Add collision detection to `GameRoom.ts`:
  - In server tick loop (setSimulationInterval), check player distances
  - If two players within collision radius (e.g., 3 units), calculate collision response
  - Apply simple impulse: push both players apart proportional to overlap
  - Broadcast corrected positions to both players
- On client, handle collision correction:
  - Add `room.onMessage('collision', ...)` handler
  - Snap local player to corrected position if significantly different
  - Remote players will naturally interpolate to new position

**Must NOT do**:
- Don't implement full physics engine on server
- Don't add complex collision shapes (sphere-sphere only)
- Don't add damage/death from collision (future feature)

**Parallelizable**: NO (needs Tasks 5 and 6)

**References**:

**Pattern References**:
- `src/game/systems/physics.ts` - Existing collision tuning constants
- Sphere-sphere collision math: standard game dev pattern

**API/Type References**:
- `this.setSimulationInterval(callback, ms)` - Colyseus server tick
- `this.broadcast('collision', data)` - Send to all clients

**External References**:
- Colyseus simulation interval: https://docs.colyseus.io/server/room/#setsimulationinterval-callback-milliseconds166

**Acceptance Criteria**:

**Manual Verification (TWO BROWSERS)**:
- [ ] Two players in same room fly toward each other
- [ ] When they collide, both get pushed apart
- [ ] No clipping through each other
- [ ] Collision feels responsive (not laggy)
- [ ] Works at various speeds (slow approach and fast ram)
- [ ] Console shows collision events on server

**Commit**: YES
- Message: `feat(server): add player-to-player collision detection`
- Files: `apps/server/src/rooms/GameRoom.ts`, `apps/web/src/game/network/useRoom.ts`

---

### Task 8: Minimal UI

**What to do**:
- Create `src/game/ui/MultiplayerPanel.tsx`:
  - Shows connection status (Disconnected/Connecting/Connected)
  - "Create Room" button → calls createRoom(), shows room code
  - "Join Room" input + button → calls joinRoom(code)
  - Shows current room code (copyable)
  - Shows connected players count (e.g., "2/8 players")
  - "Leave Room" button when connected
- Add panel to existing UI layer (absolute positioned, top-right corner)
- Style with existing Tailwind classes

**Must NOT do**:
- Don't add player names (anonymous for MVP)
- Don't add ready-up or race controls (Phase 3)
- Don't add chat
- Don't over-design (functional > beautiful)

**Parallelizable**: YES (can start after Task 4)

**References**:

**Pattern References**:
- `src/game/ui/HeatMeter.tsx` - Existing UI component pattern
- `components/ui/` - shadcn component library available

**API/Type References**:
- `useRoom()` hook - Connection state, roomCode, players
- shadcn `Button`, `Input` components

**Acceptance Criteria**:

**Manual Verification**:
- [ ] UI panel visible in top-right corner
- [ ] Click "Create Room" → shows room code (e.g., "ABC123")
- [ ] Room code is selectable/copyable
- [ ] Player count shows "1/8 players"
- [ ] In second browser, paste code, click "Join" → connects
- [ ] Both browsers show "2/8 players"
- [ ] Click "Leave Room" → returns to disconnected state
- [ ] Game still playable with UI open (no input blocking)

**Commit**: YES
- Message: `feat(web): add multiplayer connection UI panel`
- Files: `apps/web/src/game/ui/MultiplayerPanel.tsx`, `apps/web/src/game/Scene.tsx`

---

### Task 9: Integration Testing & Polish

**What to do**:
- Full end-to-end testing with 2-4 players (multiple browsers/devices)
- Test edge cases:
  - Player joins while others are moving
  - Player disconnects mid-flight
  - Rapid reconnection
  - Server restart while clients connected
  - All players leave, room disposes
- Fix any discovered issues
- Add helpful console logging for debugging
- Update README with multiplayer instructions

**Must NOT do**:
- Don't add new features
- Don't refactor working code
- Don't optimize prematurely

**Parallelizable**: NO (final task)

**References**:

**Pattern References**:
- All previous tasks - integration of all components

**Acceptance Criteria**:

**Manual Verification**:
- [ ] Test with 2 players: create, join, fly, collide, leave - all work
- [ ] Test with 4 players: same as above, still smooth
- [ ] Test disconnect: player A disconnects, B sees them disappear within 1s
- [ ] Test reconnect: player A refreshes, can rejoin same room
- [ ] Test server restart: clients show disconnected state, can reconnect
- [ ] README includes: "How to run multiplayer locally" section
- [ ] No console errors in normal operation

**Commit**: YES
- Message: `feat: complete multiplayer MVP integration`
- Files: Various fixes, `README.md`

---

## Commit Strategy

| After Task | Message | Files | Verification |
|------------|---------|-------|--------------|
| 1 | `chore: restructure as pnpm monorepo` | workspace config, moved files | pnpm install works |
| 2 | `feat(shared): add Colyseus state schema` | packages/shared/ | TypeScript compiles |
| 3 | `feat(server): add Colyseus game server` | apps/server/ | Server starts |
| 4 | `feat(web): add Colyseus client and hooks` | network/, networkStore | Connection works |
| 5 | `feat(web): sync local player state to server` | PodracerController | Messages sent |
| 6 | `feat(web): render remote players` | components/ | See other players |
| 7 | `feat(server): add collision detection` | GameRoom, useRoom | Collision works |
| 8 | `feat(web): add multiplayer UI panel` | ui/ | UI functional |
| 9 | `feat: complete multiplayer MVP` | various, README | Full integration |

---

## Success Criteria

### Verification Commands
```bash
# Start both servers
pnpm dev  # Runs both web and server

# Check server is running
curl http://localhost:2567  # Should return something

# Check web is running
curl http://localhost:3000  # Should return HTML
```

### Final Checklist
- [ ] Two players can see each other in real-time
- [ ] Movement is smooth (interpolated)
- [ ] Collision pushes players apart
- [ ] Room codes work for joining
- [ ] Disconnection handled gracefully
- [ ] No race logic added (Phase 1 only)
- [ ] No authentication added
- [ ] No over-engineering

---

## Future Phases (Out of Scope)

### Phase 2: Race Infrastructure
- Add track with start/finish line
- Checkpoint system
- Lap counting
- Race position calculation

### Phase 3: Full Race Flow
- Lobby with ready-up system
- Countdown and synchronized start
- Race results and leaderboard
- Public matchmaking

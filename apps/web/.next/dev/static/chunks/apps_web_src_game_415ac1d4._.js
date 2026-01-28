(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/apps/web/src/game/hooks/useVerletCable.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useVerletCable",
    ()=>useVerletCable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
const DEFAULT_GRAVITY = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0, -9.8, 0);
const MAX_DELTA = 0.033;
const INITIAL_SAG_MULTIPLIER = 0.15;
function useVerletCable(startRef, endRef, options = {}) {
    _s();
    const { segments = 10, damping = 0.98, gravity = DEFAULT_GRAVITY, constraintIterations = 3 } = options;
    const pointsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const initializedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const restLengthRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const outputPositions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const scratch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useVerletCable.useMemo[scratch]": ()=>({
                velocity: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                gravityScaled: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                diff: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                offset: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
            })
    }["useVerletCable.useMemo[scratch]"], []);
    const initializePoints = (start, end)=>{
        const points = [];
        const totalLength = start.distanceTo(end);
        restLengthRef.current = totalLength / segments;
        for(let i = 0; i <= segments; i++){
            const t = i / segments;
            const position = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]().lerpVectors(start, end, t);
            const sagAmount = Math.sin(t * Math.PI) * INITIAL_SAG_MULTIPLIER;
            position.y -= sagAmount;
            points.push({
                position: position.clone(),
                oldPosition: position.clone(),
                locked: i === 0 || i === segments
            });
        }
        pointsRef.current = points;
        outputPositions.current = points.map((p)=>p.position.clone());
        initializedRef.current = true;
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "useVerletCable.useFrame": (_, delta)=>{
            const start = startRef.current;
            const end = endRef.current;
            if (!start || !end) return;
            if (!initializedRef.current) {
                initializePoints(start, end);
                return;
            }
            const points = pointsRef.current;
            const restLength = restLengthRef.current;
            const dt = Math.min(delta, MAX_DELTA);
            const s = scratch;
            points[0].position.copy(start);
            points[0].oldPosition.copy(start);
            points[segments].position.copy(end);
            points[segments].oldPosition.copy(end);
            for(let i = 1; i < segments; i++){
                const point = points[i];
                if (point.locked) continue;
                s.velocity.subVectors(point.position, point.oldPosition);
                point.oldPosition.copy(point.position);
                point.position.addScaledVector(s.velocity, damping);
                s.gravityScaled.copy(gravity).multiplyScalar(dt * dt);
                point.position.add(s.gravityScaled);
            }
            for(let iteration = 0; iteration < constraintIterations; iteration++){
                for(let i = 0; i < segments; i++){
                    const p1 = points[i];
                    const p2 = points[i + 1];
                    s.diff.subVectors(p2.position, p1.position);
                    const distance = s.diff.length();
                    if (distance === 0) continue;
                    const correction = (distance - restLength) / distance;
                    s.offset.copy(s.diff).multiplyScalar(correction * 0.5);
                    if (!p1.locked && !p2.locked) {
                        p1.position.add(s.offset);
                        p2.position.sub(s.offset);
                    } else if (!p1.locked) {
                        s.offset.multiplyScalar(2);
                        p1.position.add(s.offset);
                    } else if (!p2.locked) {
                        s.offset.multiplyScalar(2);
                        p2.position.sub(s.offset);
                    }
                }
            }
            for(let i = 0; i <= segments; i++){
                outputPositions.current[i].copy(points[i].position);
            }
        }
    }["useVerletCable.useFrame"]);
    return outputPositions;
}
_s(useVerletCable, "KmJFkwzqPVO6w5Y9SAJFFefmxLE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/Cable.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Cable",
    ()=>Cable
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$hooks$2f$useVerletCable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/hooks/useVerletCable.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const TUBE_RADIAL_SEGMENTS = 8;
const TUBE_CLOSED = false;
const INITIAL_SAG_AMOUNT = 0.15;
function Cable({ startPos, endPos, segments = 10, radius = 0.02, color = "#ff6600", metalness = 0.8, roughness = 0.3 }) {
    _s();
    const meshRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const geometryRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const curveRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const startRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(startPos);
    const endRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(endPos);
    startRef.current = startPos;
    endRef.current = endPos;
    const cablePoints = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$hooks$2f$useVerletCable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVerletCable"])(startRef, endRef, {
        segments
    });
    const tubularSegments = segments * 4;
    const scratchVectors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Cable.useMemo[scratchVectors]": ()=>{
            return Array.from({
                length: segments + 1
            }, {
                "Cable.useMemo[scratchVectors]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
            }["Cable.useMemo[scratchVectors]"]);
        }
    }["Cable.useMemo[scratchVectors]"], [
        segments
    ]);
    const prevPointsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])([]);
    const MOVEMENT_THRESHOLD = 0.01;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Cable.useEffect": ()=>{
            if (!meshRef.current) return;
            const initialPoints = [];
            for(let i = 0; i <= segments; i++){
                const t = i / segments;
                const point = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]().lerpVectors(startPos, endPos, t);
                point.y -= Math.sin(t * Math.PI) * INITIAL_SAG_AMOUNT;
                initialPoints.push(point);
            }
            curveRef.current = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](initialPoints);
            const initialGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TubeGeometry"](curveRef.current, tubularSegments, radius, TUBE_RADIAL_SEGMENTS, TUBE_CLOSED);
            meshRef.current.geometry.dispose();
            meshRef.current.geometry = initialGeometry;
            geometryRef.current = initialGeometry;
            return ({
                "Cable.useEffect": ()=>{
                    initialGeometry.dispose();
                }
            })["Cable.useEffect"];
        }
    }["Cable.useEffect"], [
        segments,
        radius,
        tubularSegments
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "Cable.useFrame": ()=>{
            if (!meshRef.current || !cablePoints.current.length || !geometryRef.current || !curveRef.current) return;
            // Check if cable has moved enough to warrant geometry update
            let needsUpdate = prevPointsRef.current.length === 0;
            if (!needsUpdate) {
                for(let i = 0; i < cablePoints.current.length; i++){
                    if (cablePoints.current[i].distanceToSquared(prevPointsRef.current[i]) > MOVEMENT_THRESHOLD * MOVEMENT_THRESHOLD) {
                        needsUpdate = true;
                        break;
                    }
                }
            }
            if (!needsUpdate) return;
            // Cache current positions for next frame comparison
            if (prevPointsRef.current.length === 0) {
                prevPointsRef.current = cablePoints.current.map({
                    "Cable.useFrame": (p)=>p.clone()
                }["Cable.useFrame"]);
            } else {
                for(let i = 0; i < cablePoints.current.length; i++){
                    prevPointsRef.current[i].copy(cablePoints.current[i]);
                }
            }
            for(let i = 0; i < cablePoints.current.length; i++){
                scratchVectors[i].copy(cablePoints.current[i]);
            }
            curveRef.current.points = scratchVectors;
            // TubeGeometry requires full recalculation due to Frenet-Serret frame computation
            const newGeometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TubeGeometry"](curveRef.current, tubularSegments, radius, TUBE_RADIAL_SEGMENTS, TUBE_CLOSED);
            const oldPositions = geometryRef.current.getAttribute("position");
            const newPositions = newGeometry.getAttribute("position");
            if (oldPositions && newPositions && oldPositions.count === newPositions.count) {
                oldPositions.copyArray(newPositions.array);
                oldPositions.needsUpdate = true;
                const oldNormals = geometryRef.current.getAttribute("normal");
                const newNormals = newGeometry.getAttribute("normal");
                if (oldNormals && newNormals) {
                    oldNormals.copyArray(newNormals.array);
                    oldNormals.needsUpdate = true;
                }
                newGeometry.dispose();
            } else {
                geometryRef.current.dispose();
                meshRef.current.geometry = newGeometry;
                geometryRef.current = newGeometry;
            }
        }
    }["Cable.useFrame"]);
    const initialGeometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Cable.useMemo[initialGeometry]": ()=>{
            const points = [];
            for(let i = 0; i <= segments; i++){
                const t = i / segments;
                const point = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]().lerpVectors(startPos, endPos, t);
                point.y -= Math.sin(t * Math.PI) * INITIAL_SAG_AMOUNT;
                points.push(point);
            }
            const curve = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CatmullRomCurve3"](points);
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["TubeGeometry"](curve, tubularSegments, radius, TUBE_RADIAL_SEGMENTS, TUBE_CLOSED);
        }
    }["Cable.useMemo[initialGeometry]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Cable.useEffect": ()=>{
            return ({
                "Cable.useEffect": ()=>{
                    initialGeometry.dispose();
                }
            })["Cable.useEffect"];
        }
    }["Cable.useEffect"], [
        initialGeometry
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
        ref: meshRef,
        geometry: initialGeometry,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
            color: color,
            metalness: metalness,
            roughness: roughness
        }, void 0, false, {
            fileName: "[project]/apps/web/src/game/components/Cable.tsx",
            lineNumber: 187,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/web/src/game/components/Cable.tsx",
        lineNumber: 186,
        columnNumber: 5
    }, this);
}
_s(Cable, "WYddZUI0AaD4Zd17xRCTl3WRXAA=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$hooks$2f$useVerletCable$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useVerletCable"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = Cable;
var _c;
__turbopack_context__.k.register(_c, "Cable");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BOOST_TUNING",
    ()=>BOOST_TUNING,
    "COLLISION_TUNING",
    ()=>COLLISION_TUNING,
    "DEATH_TUNING",
    ()=>DEATH_TUNING,
    "HEAT_TUNING",
    ()=>HEAT_TUNING,
    "useEngineStore",
    ()=>useEngineStore,
    "useGameStore",
    ()=>useGameStore,
    "useSpeedStore",
    ()=>useSpeedStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.10_@types+react@19.2.9_react@19.2.3_use-sync-external-store@1.6.0_react@19.2.3_/node_modules/zustand/esm/react.mjs [app-client] (ecmascript)");
;
const HEAT_TUNING = {
    maxHeat: 100,
    overheatExitThreshold: 90,
    heatBuildRate: 40,
    heatDecayRate: 25,
    driftCoolingRate: 50,
    driftSpeedThreshold: 10,
    overheatWarningTime: 0.5,
    overheatDeathTime: 1.5
};
const DEATH_TUNING = {
    deathDuration: 2.0,
    deathDragMultiplier: 3,
    deathSteerNoise: 4,
    deathSteerNoiseFreq: 8,
    immunityDuration: 0.5
};
const COLLISION_TUNING = {
    lethalImpactSpeed: 80
};
const BOOST_TUNING = {
    speedMultiplier: 1.4,
    boostAccelMultiplier: 0.5
};
const INITIAL_STATE = {
    playerState: "alive",
    stateTimer: 0,
    heat: 0,
    heatState: "normal",
    overheatBoostTime: 0,
    speedRatio: 0,
    isBoosting: false
};
const useGameStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["create"])((set, get)=>({
        ...INITIAL_STATE,
        setSpeedRatio: (ratio)=>{
            if (Math.abs(get().speedRatio - ratio) > 0.001) {
                set({
                    speedRatio: ratio
                });
            }
        },
        setIsBoosting: (v)=>set({
                isBoosting: v
            }),
        die: ()=>{
            const { playerState } = get();
            if (playerState !== "alive") return;
            set({
                playerState: "dying",
                stateTimer: DEATH_TUNING.deathDuration,
                isBoosting: false,
                heat: 0,
                heatState: "normal",
                overheatBoostTime: 0
            });
        },
        respawn: ()=>{
            set({
                playerState: "immune",
                stateTimer: DEATH_TUNING.immunityDuration
            });
        },
        addHeat: (amount)=>{
            const { playerState, heat } = get();
            if (playerState !== "alive" && playerState !== "immune") return;
            const newHeat = Math.min(heat + amount, HEAT_TUNING.maxHeat);
            set({
                heat: newHeat,
                heatState: newHeat >= HEAT_TUNING.maxHeat ? "overheated" : "normal"
            });
        },
        coolHeat: (amount)=>{
            const { playerState, heat, heatState } = get();
            if (playerState !== "alive" && playerState !== "immune") return;
            const newHeat = Math.max(0, heat - amount);
            const stillOverheated = heatState === "overheated" && newHeat >= HEAT_TUNING.overheatExitThreshold;
            set({
                heat: newHeat,
                heatState: stillOverheated ? "overheated" : "normal",
                overheatBoostTime: stillOverheated ? get().overheatBoostTime : 0
            });
        },
        tickStateTimer: (delta)=>{
            const { playerState, stateTimer } = get();
            if (playerState === "dying") {
                const newTimer = stateTimer - delta;
                if (newTimer <= 0) {
                    set({
                        playerState: "respawning",
                        stateTimer: 0
                    });
                } else {
                    set({
                        stateTimer: newTimer
                    });
                }
            } else if (playerState === "immune") {
                const newTimer = stateTimer - delta;
                if (newTimer <= 0) {
                    set({
                        playerState: "alive",
                        stateTimer: 0
                    });
                } else {
                    set({
                        stateTimer: newTimer
                    });
                }
            }
        },
        tickOverheatTimer: (delta, isBoosting)=>{
            const { playerState, heatState, overheatBoostTime } = get();
            if (playerState !== "alive" && playerState !== "immune") return;
            if (heatState !== "overheated") {
                if (overheatBoostTime > 0) set({
                    overheatBoostTime: 0
                });
                return;
            }
            if (isBoosting) {
                const newTime = overheatBoostTime + delta;
                if (newTime >= HEAT_TUNING.overheatDeathTime) {
                    get().die();
                } else {
                    set({
                        overheatBoostTime: newTime
                    });
                }
            } else if (overheatBoostTime > 0) {
                set({
                    overheatBoostTime: 0
                });
            }
        },
        reset: ()=>set(INITIAL_STATE)
    }));
const useEngineStore = useGameStore;
const useSpeedStore = useGameStore;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/ExhaustParticles.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ExhaustParticles",
    ()=>ExhaustParticles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.10_@types+react@19.2.9_react@19.2.3_use-sync-external-store@1.6.0_react@19.2.3_/node_modules/zustand/esm/react/shallow.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
const TUNING = {
    particleCount: 400,
    lifetime: 1.0,
    emitRate: 0.004,
    emitCountPerEngine: 2,
    engineWidth: 1.5,
    engineHeight: 0,
    engineBack: 2.2,
    spawnJitter: 0.2,
    kickBackward: 25,
    kickBackwardSpeed: 35,
    kickSpread: 2.5,
    kickUp: 0.8,
    drag: 0.96,
    sizeBase: 1.5,
    sizeSpeed: 1.0,
    colorHueBase: 0.08,
    colorHueHeatShift: 0.06,
    colorLightness: 0.7,
    colorLightnessHeat: 0.2
};
function ExhaustParticles({ podracerRef, engineGroupRef }) {
    _s();
    const pointsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastEmitTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const nextParticle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const speedRatio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])({
        "ExhaustParticles.useGameStore[speedRatio]": (state)=>state.speedRatio
    }["ExhaustParticles.useGameStore[speedRatio]"]);
    const { heat, isBoosting, playerState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useShallow"])({
        "ExhaustParticles.useGameStore.useShallow": (state)=>({
                heat: state.heat,
                isBoosting: state.isBoosting,
                playerState: state.playerState
            })
    }["ExhaustParticles.useGameStore.useShallow"]));
    const isDying = playerState === "dying";
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ExhaustParticles.useMemo[data]": ()=>{
            const count = TUNING.particleCount;
            return {
                positions: new Float32Array(count * 3),
                velocities: new Float32Array(count * 3),
                lifetimes: new Float32Array(count),
                maxLifetimes: new Float32Array(count),
                sizes: new Float32Array(count),
                colors: new Float32Array(count * 3)
            };
        }
    }["ExhaustParticles.useMemo[data]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ExhaustParticles.useMemo": ()=>{
            for(let i = 0; i < TUNING.particleCount; i++){
                data.positions[i * 3 + 1] = -1000;
                data.lifetimes[i] = 0;
                data.sizes[i] = 0;
            }
        }
    }["ExhaustParticles.useMemo"], [
        data
    ]);
    const scratchColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ExhaustParticles.useMemo[scratchColor]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]()
    }["ExhaustParticles.useMemo[scratchColor]"], []);
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ExhaustParticles.useMemo[geometry]": ()=>{
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            geo.setAttribute("position", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](data.positions, 3));
            geo.setAttribute("size", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](data.sizes, 1));
            geo.setAttribute("color", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](data.colors, 3));
            return geo;
        }
    }["ExhaustParticles.useMemo[geometry]"], [
        data
    ]);
    const material = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ExhaustParticles.useMemo[material]": ()=>{
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
                vertexShader: `
        attribute float size;
        attribute vec3 color;
        varying vec3 vColor;
        
        void main() {
          vColor = color;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
                fragmentShader: `
        varying vec3 vColor;
        
        void main() {
          float dist = length(gl_PointCoord - vec2(0.5));
          if (dist > 0.5) discard;
          
          float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
          alpha *= alpha;
          
          vec3 glowColor = vColor * 1.5 + vec3(0.4, 0.15, 0.0);
          gl_FragColor = vec4(glowColor, alpha * 1.2);
        }
      `,
                transparent: true,
                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
                depthWrite: false
            });
        }
    }["ExhaustParticles.useMemo[material]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ExhaustParticles.useEffect": ()=>{
            return ({
                "ExhaustParticles.useEffect": ()=>{
                    geometry.dispose();
                    material.dispose();
                }
            })["ExhaustParticles.useEffect"];
        }
    }["ExhaustParticles.useEffect"], [
        geometry,
        material
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "ExhaustParticles.useFrame": (state, delta)=>{
            if (!pointsRef.current || !podracerRef.current || !engineGroupRef.current) return;
            const { positions, velocities, lifetimes, maxLifetimes, sizes, colors } = data;
            const time = state.clock.elapsedTime;
            const T = TUNING;
            const pod = podracerRef.current;
            const podPos = pod.position;
            const podRotY = pod.rotation.y;
            const engineRoll = engineGroupRef.current.rotation.z;
            const backX = Math.sin(podRotY);
            const backZ = Math.cos(podRotY);
            const rightX = -backZ;
            const rightZ = backX;
            const heatRatio = heat / __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].maxHeat;
            const cosRoll = Math.cos(engineRoll);
            const sinRoll = Math.sin(engineRoll);
            const shouldEmit = isBoosting && !isDying && time - lastEmitTime.current > T.emitRate;
            if (shouldEmit) {
                const engineSides = [
                    {
                        side: -1
                    },
                    {
                        side: 1
                    }
                ];
                for (const engine of engineSides){
                    for(let e = 0; e < T.emitCountPerEngine; e++){
                        const i = nextParticle.current;
                        nextParticle.current = (nextParticle.current + 1) % T.particleCount;
                        const jitterX = (Math.random() - 0.5) * T.spawnJitter;
                        const jitterY = (Math.random() - 0.5) * T.spawnJitter;
                        const localX = engine.side * T.engineWidth;
                        const localY = T.engineHeight;
                        const rolledX = localX * cosRoll - localY * sinRoll;
                        const rolledY = localX * sinRoll + localY * cosRoll;
                        positions[i * 3] = podPos.x + backX * T.engineBack + rightX * rolledX + jitterX;
                        positions[i * 3 + 1] = podPos.y + rolledY + jitterY;
                        positions[i * 3 + 2] = podPos.z + backZ * T.engineBack + rightZ * rolledX;
                        const kickBack = T.kickBackward + speedRatio * T.kickBackwardSpeed;
                        const spreadX = (Math.random() - 0.5) * T.kickSpread;
                        const spreadZ = (Math.random() - 0.5) * T.kickSpread;
                        velocities[i * 3] = backX * kickBack + spreadX;
                        velocities[i * 3 + 1] = T.kickUp + (Math.random() - 0.5) * 0.5;
                        velocities[i * 3 + 2] = backZ * kickBack + spreadZ;
                        const life = T.lifetime * (0.7 + Math.random() * 0.3);
                        lifetimes[i] = life;
                        maxLifetimes[i] = life;
                        sizes[i] = T.sizeBase + T.sizeSpeed * speedRatio;
                        const hue = Math.max(0, T.colorHueBase - heatRatio * T.colorHueHeatShift + Math.random() * 0.02);
                        scratchColor.setHSL(hue, 1, T.colorLightness + heatRatio * T.colorLightnessHeat);
                        colors[i * 3] = scratchColor.r;
                        colors[i * 3 + 1] = scratchColor.g;
                        colors[i * 3 + 2] = scratchColor.b;
                    }
                }
                lastEmitTime.current = time;
            }
            const baseHue = T.colorHueBase - heatRatio * T.colorHueHeatShift;
            const baseLightness = T.colorLightness + heatRatio * T.colorLightnessHeat;
            const baseSize = T.sizeBase + T.sizeSpeed * speedRatio;
            for(let i = 0; i < T.particleCount; i++){
                const life = lifetimes[i];
                if (life <= 0) continue;
                const i3 = i * 3;
                lifetimes[i] = life - delta;
                velocities[i3] *= T.drag;
                velocities[i3 + 1] *= T.drag;
                velocities[i3 + 2] *= T.drag;
                positions[i3] += velocities[i3] * delta;
                positions[i3 + 1] += velocities[i3 + 1] * delta;
                positions[i3 + 2] += velocities[i3 + 2] * delta;
                const lifeRatio = lifetimes[i] / maxLifetimes[i];
                sizes[i] = baseSize * lifeRatio;
                scratchColor.setHSL(Math.max(0, baseHue * lifeRatio), 1, baseLightness * lifeRatio);
                colors[i3] = scratchColor.r;
                colors[i3 + 1] = scratchColor.g;
                colors[i3 + 2] = scratchColor.b;
                if (lifetimes[i] <= 0) {
                    positions[i3 + 1] = -1000;
                    sizes[i] = 0;
                }
            }
            geometry.attributes.position.needsUpdate = true;
            geometry.attributes.size.needsUpdate = true;
            geometry.attributes.color.needsUpdate = true;
        }
    }["ExhaustParticles.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("points", {
        ref: pointsRef,
        geometry: geometry,
        material: material,
        frustumCulled: false
    }, void 0, false, {
        fileName: "[project]/apps/web/src/game/components/ExhaustParticles.tsx",
        lineNumber: 236,
        columnNumber: 10
    }, this);
}
_s(ExhaustParticles, "qQMeNY85mboOxu8TSf09MdW7FEc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = ExhaustParticles;
var _c;
__turbopack_context__.k.register(_c, "ExhaustParticles");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/DustParticles.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DustParticles",
    ()=>DustParticles
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const TUNING = {
    particleCount: 600,
    lifetime: 8.0,
    emitRateSlow: 0.015,
    emitRateFast: 0.003,
    emitCountBase: 2,
    emitCountScale: 10,
    speedThreshold: 0.02,
    engineWidth: 1.5,
    engineWidthJitter: 0.5,
    spawnBehindMin: 4,
    spawnBehindRange: 3,
    spawnBehindSpeedScale: 8,
    spawnBehindBoostScale: 6,
    spawnLateralJitter: 1.5,
    spawnHeight: 0.1,
    spawnHeightRange: 0.5,
    kickBackward: 2,
    kickBackwardSpeed: 4,
    kickBackwardBoost: 3,
    kickOutward: 1,
    kickOutwardRange: 2,
    kickUp: 1,
    kickUpRange: 3,
    kickRandom: 2,
    dragXZ: 0.985,
    dragY: 0.97,
    gravity: 0.1,
    terminalY: -0.2,
    groundHeight: 0.1,
    groundBounce: 0.2,
    sizeStart: 2,
    sizePeak: 6,
    sizeEnd: 3,
    peakLifeRatio: 0.15,
    colorBrightnessMin: 0.55,
    colorBrightnessRange: 0.25,
    colorR: 0.92,
    colorG: 0.80,
    colorB: 0.55,
    fadeExponent: 0.2
};
function DustParticles({ podracerRef }) {
    _s();
    const pointsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastEmitTime = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const nextParticle = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const speedRatio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])({
        "DustParticles.useGameStore[speedRatio]": (state)=>state.speedRatio
    }["DustParticles.useGameStore[speedRatio]"]);
    const isBoosting = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])({
        "DustParticles.useGameStore[isBoosting]": (state)=>state.isBoosting
    }["DustParticles.useGameStore[isBoosting]"]);
    const data = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DustParticles.useMemo[data]": ()=>{
            const count = TUNING.particleCount;
            return {
                positions: new Float32Array(count * 3),
                velocities: new Float32Array(count * 3),
                lifetimes: new Float32Array(count),
                maxLifetimes: new Float32Array(count),
                baseSizes: new Float32Array(count),
                sizes: new Float32Array(count),
                colors: new Float32Array(count * 3),
                alphas: new Float32Array(count)
            };
        }
    }["DustParticles.useMemo[data]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DustParticles.useMemo": ()=>{
            for(let i = 0; i < TUNING.particleCount; i++){
                data.positions[i * 3 + 1] = -1000;
                data.lifetimes[i] = 0;
                data.sizes[i] = 0;
            }
        }
    }["DustParticles.useMemo"], [
        data
    ]);
    const podPosRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]());
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DustParticles.useMemo[geometry]": ()=>{
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            geo.setAttribute("position", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](data.positions, 3));
            geo.setAttribute("color", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](data.colors, 3));
            return geo;
        }
    }["DustParticles.useMemo[geometry]"], [
        data
    ]);
    const material = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "DustParticles.useMemo[material]": ()=>{
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PointsMaterial"]({
                size: 4,
                vertexColors: true,
                transparent: true,
                opacity: 0.8,
                sizeAttenuation: true,
                depthWrite: false
            });
        }
    }["DustParticles.useMemo[material]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "DustParticles.useEffect": ()=>{
            return ({
                "DustParticles.useEffect": ()=>{
                    geometry.dispose();
                    material.dispose();
                }
            })["DustParticles.useEffect"];
        }
    }["DustParticles.useEffect"], [
        geometry,
        material
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "DustParticles.useFrame": (state, delta)=>{
            if (!pointsRef.current || !podracerRef.current) return;
            const { positions, velocities, lifetimes, maxLifetimes, baseSizes, colors, alphas } = data;
            const time = state.clock.elapsedTime;
            const T = TUNING;
            const podPos = podracerRef.current.position;
            const podRotY = podracerRef.current.rotation.y;
            const backX = Math.sin(podRotY);
            const backZ = Math.cos(podRotY);
            const rightX = -backZ;
            const rightZ = backX;
            const boostMult = isBoosting ? 1.5 : 1;
            const emitRate = (T.emitRateSlow + (T.emitRateFast - T.emitRateSlow) * speedRatio) / boostMult;
            if (speedRatio > T.speedThreshold && time - lastEmitTime.current > emitRate) {
                const toEmit = Math.ceil((T.emitCountBase + speedRatio * T.emitCountScale) * boostMult);
                for(let e = 0; e < toEmit; e++){
                    const i = nextParticle.current;
                    nextParticle.current = (nextParticle.current + 1) % T.particleCount;
                    const side = Math.random() < 0.5 ? -1 : 1;
                    const engineOff = T.engineWidth + Math.random() * T.engineWidthJitter;
                    const boostBehind = isBoosting ? T.spawnBehindBoostScale : 0;
                    const behind = T.spawnBehindMin + Math.random() * T.spawnBehindRange + speedRatio * T.spawnBehindSpeedScale + boostBehind;
                    const lateral = (Math.random() - 0.5) * T.spawnLateralJitter;
                    positions[i * 3] = podPos.x + backX * behind + rightX * (side * engineOff + lateral);
                    positions[i * 3 + 1] = T.spawnHeight + Math.random() * T.spawnHeightRange;
                    positions[i * 3 + 2] = podPos.z + backZ * behind + rightZ * (side * engineOff + lateral);
                    const boostKick = isBoosting ? T.kickBackwardBoost : 0;
                    const kickBack = T.kickBackward + speedRatio * T.kickBackwardSpeed + boostKick;
                    const kickOut = side * (T.kickOutward + Math.random() * T.kickOutwardRange);
                    velocities[i * 3] = backX * kickBack + rightX * kickOut + (Math.random() - 0.5) * T.kickRandom;
                    velocities[i * 3 + 1] = T.kickUp + Math.random() * T.kickUpRange;
                    velocities[i * 3 + 2] = backZ * kickBack + rightZ * kickOut + (Math.random() - 0.5) * T.kickRandom;
                    const life = T.lifetime * (0.6 + Math.random() * 0.4);
                    lifetimes[i] = life;
                    maxLifetimes[i] = life;
                    baseSizes[i] = T.sizeStart;
                    alphas[i] = 1.0;
                    const brightness = T.colorBrightnessMin + Math.random() * T.colorBrightnessRange;
                    colors[i * 3] = brightness * T.colorR;
                    colors[i * 3 + 1] = brightness * T.colorG;
                    colors[i * 3 + 2] = brightness * T.colorB;
                }
                lastEmitTime.current = time;
            }
            const i3Stride = 3;
            for(let i = 0; i < T.particleCount; i++){
                const life = lifetimes[i];
                if (life <= 0) continue;
                const i3 = i * i3Stride;
                lifetimes[i] = life - delta;
                velocities[i3] *= T.dragXZ;
                velocities[i3 + 1] *= T.dragY;
                velocities[i3 + 2] *= T.dragXZ;
                if (velocities[i3 + 1] > T.terminalY) {
                    velocities[i3 + 1] -= T.gravity * delta;
                }
                positions[i3] += velocities[i3] * delta;
                positions[i3 + 1] += velocities[i3 + 1] * delta;
                positions[i3 + 2] += velocities[i3 + 2] * delta;
                if (positions[i3 + 1] < T.groundHeight) {
                    positions[i3 + 1] = T.groundHeight;
                    velocities[i3 + 1] = Math.abs(velocities[i3 + 1]) * T.groundBounce;
                }
                const lifeRatio = lifetimes[i] / maxLifetimes[i];
                const age = 1 - lifeRatio;
                const size = age < T.peakLifeRatio ? T.sizeStart + age / T.peakLifeRatio * (T.sizePeak - T.sizeStart) : T.sizePeak * (1 - (age - T.peakLifeRatio) / (1 - T.peakLifeRatio) * 0.8);
                baseSizes[i] = size * Math.max(0.1, age > 0.5 ? 1 - (age - 0.5) * 1.5 : 1);
                const totalFade = Math.pow(lifeRatio, T.fadeExponent) * Math.max(0, age > 0.6 ? 1 - (age - 0.6) * 2 : 1);
                colors[i3] = T.colorBrightnessMin * T.colorR * totalFade;
                colors[i3 + 1] = T.colorBrightnessMin * T.colorG * totalFade;
                colors[i3 + 2] = T.colorBrightnessMin * T.colorB * totalFade;
                if (lifetimes[i] <= 0) {
                    positions[i3 + 1] = -1000;
                    baseSizes[i] = 0;
                }
            }
            podPosRef.current.copy(podPos);
            material.size = 4 * (0.8 + speedRatio * 0.4);
            geometry.attributes.position.needsUpdate = true;
            geometry.attributes.color.needsUpdate = true;
        }
    }["DustParticles.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("points", {
        ref: pointsRef,
        geometry: geometry,
        material: material,
        frustumCulled: false
    }, void 0, false, {
        fileName: "[project]/apps/web/src/game/components/DustParticles.tsx",
        lineNumber: 226,
        columnNumber: 10
    }, this);
}
_s(DustParticles, "6GTHSnRAD/z6KOxeyiCmvl1oaF8=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = DustParticles;
var _c;
__turbopack_context__.k.register(_c, "DustParticles");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/systems/noise.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createCachedNoise",
    ()=>createCachedNoise,
    "simplex2D",
    ()=>simplex2D,
    "updateCachedNoise",
    ()=>updateCachedNoise
]);
function simplex2D(x, y) {
    const F2 = 0.5 * (Math.sqrt(3) - 1);
    const G2 = (3 - Math.sqrt(3)) / 6;
    const s = (x + y) * F2;
    const i = Math.floor(x + s);
    const j = Math.floor(y + s);
    const t = (i + j) * G2;
    const X0 = i - t;
    const Y0 = j - t;
    const x0 = x - X0;
    const y0 = y - Y0;
    const i1 = x0 > y0 ? 1 : 0;
    const j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const hash = (n)=>{
        const h = Math.sin(n * 127.1 + n * 311.7) * 43758.5453;
        return h - Math.floor(h);
    };
    const grad = (h, gx, gy)=>{
        const angle = h * Math.PI * 2;
        return Math.cos(angle) * gx + Math.sin(angle) * gy;
    };
    let n0 = 0, n1 = 0, n2 = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 >= 0) {
        t0 *= t0;
        n0 = t0 * t0 * grad(hash(i + j * 57), x0, y0);
    }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 >= 0) {
        t1 *= t1;
        n1 = t1 * t1 * grad(hash(i + i1 + (j + j1) * 57), x1, y1);
    }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 >= 0) {
        t2 *= t2;
        n2 = t2 * t2 * grad(hash(i + 1 + (j + 1) * 57), x2, y2);
    }
    return 70 * (n0 + n1 + n2);
}
function createCachedNoise() {
    return {
        lowX: 0,
        lowY: 0,
        lowZ: 0,
        midX: 0,
        midY: 0,
        highX: 0,
        highY: 0,
        frameCount: 0
    };
}
function updateCachedNoise(cache, time, config, updateInterval = 3) {
    cache.frameCount++;
    if (cache.frameCount >= updateInterval) {
        cache.frameCount = 0;
        cache.lowX = simplex2D(time * config.shakeFrequencyLow, 0);
        cache.lowY = simplex2D(0, time * config.shakeFrequencyLow);
        cache.midX = simplex2D(time * config.shakeFrequencyMid, 100);
        cache.midY = simplex2D(100, time * config.shakeFrequencyMid);
        cache.highX = simplex2D(time * config.shakeFrequencyHigh, 200);
        cache.highY = simplex2D(200, time * config.shakeFrequencyHigh);
        cache.lowZ = simplex2D(time * config.shakeFrequencyLow, 300);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/systems/physics.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PHYSICS_TUNING",
    ()=>PHYSICS_TUNING,
    "applyPhysicsToRigidBody",
    ()=>applyPhysicsToRigidBody,
    "resetRigidBody",
    ()=>resetRigidBody,
    "updatePhysics",
    ()=>updatePhysics
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$noise$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/systems/noise.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
;
;
;
const PHYSICS_TUNING = {
    acceleration: 250,
    braking: 120,
    maxSpeed: 250,
    drag: 0.3,
    turnRateMax: 3.0,
    turnRateMin: 0.4,
    driftFactor: 0.25
};
function updatePhysics(rigidBody, input, currentMoveAngle, isDying, elapsedTime, delta) {
    const vel = rigidBody.linvel();
    let speed = Math.sqrt(vel.x ** 2 + vel.z ** 2);
    let turn = input.turn;
    let effectiveMaxSpeed = PHYSICS_TUNING.maxSpeed;
    let effectiveDrag = PHYSICS_TUNING.drag;
    if (isDying) {
        effectiveMaxSpeed = PHYSICS_TUNING.maxSpeed * 0.3;
        effectiveDrag = PHYSICS_TUNING.drag * __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEATH_TUNING"].deathDragMultiplier;
        const noise = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$noise$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["simplex2D"])(elapsedTime * __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEATH_TUNING"].deathSteerNoiseFreq, 0);
        turn += noise * __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DEATH_TUNING"].deathSteerNoise;
    } else if (input.wantsBoost) {
        effectiveMaxSpeed = PHYSICS_TUNING.maxSpeed * __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BOOST_TUNING"].speedMultiplier;
    }
    const speedRatio = Math.min(speed / PHYSICS_TUNING.maxSpeed, 1);
    let moveAngle = currentMoveAngle;
    if (speed > 0.5) {
        moveAngle = Math.atan2(-vel.x, -vel.z);
    }
    const turnRate = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(PHYSICS_TUNING.turnRateMax, PHYSICS_TUNING.turnRateMin, speedRatio);
    moveAngle -= turn * turnRate * delta;
    const isBoosting = input.wantsBoost && input.forward > 0 && speed > 10;
    if (input.forward > 0 && !isDying) {
        const boostAccel = isBoosting ? PHYSICS_TUNING.acceleration * __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BOOST_TUNING"].boostAccelMultiplier : 0;
        const normalAccel = PHYSICS_TUNING.acceleration * (1 - speedRatio);
        speed += (normalAccel + boostAccel) * delta;
    } else if (input.forward < 0) {
        speed -= PHYSICS_TUNING.braking * delta;
    }
    speed *= 1 - effectiveDrag * delta;
    speed = Math.max(0, Math.min(speed, effectiveMaxSpeed));
    let heatDelta = 0;
    if (isBoosting) {
        heatDelta = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].heatBuildRate * delta;
    } else if (!isDying) {
        const isDrifting = Math.abs(turn) > 0.1 && speed > __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].driftSpeedThreshold;
        if (isDrifting) {
            heatDelta = -__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].driftCoolingRate * delta;
        } else {
            heatDelta = -__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].heatDecayRate * delta;
        }
    }
    const newVelX = -Math.sin(moveAngle) * speed;
    const newVelZ = -Math.cos(moveAngle) * speed;
    return {
        newVelX,
        newVelZ,
        newMoveAngle: moveAngle,
        newSpeed: speed,
        speedRatio,
        isBoosting,
        heatDelta
    };
}
function applyPhysicsToRigidBody(rigidBody, newVelX, newVelZ) {
    const currentVel = rigidBody.linvel();
    rigidBody.setLinvel({
        x: newVelX,
        y: currentVel.y,
        z: newVelZ
    }, true);
}
function resetRigidBody(rigidBody, position) {
    rigidBody.setTranslation({
        x: position[0],
        y: position[1],
        z: position[2]
    }, true);
    rigidBody.setLinvel({
        x: 0,
        y: 0,
        z: 0
    }, true);
    rigidBody.setAngvel({
        x: 0,
        y: 0,
        z: 0
    }, true);
    rigidBody.resetForces(true);
    rigidBody.resetTorques(true);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/systems/camera.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CAMERA_TUNING",
    ()=>CAMERA_TUNING,
    "applyCameraShake",
    ()=>applyCameraShake,
    "createCameraState",
    ()=>createCameraState,
    "updateCameraArm",
    ()=>updateCameraArm,
    "updateCameraFOV",
    ()=>updateCameraFOV,
    "updateCameraLookAt",
    ()=>updateCameraLookAt,
    "updateCameraPosition",
    ()=>updateCameraPosition
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$noise$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/systems/noise.ts [app-client] (ecmascript)");
;
;
const CAMERA_TUNING = {
    armLength: 12,
    armLengthMax: 18,
    armHeight: 5,
    lookAheadDistance: 8,
    restFOV: 55,
    maxSpeedFOV: 105,
    fovSmoothing: 6,
    shakeAmplitudeXY: 0.25,
    shakeAmplitudeZ: 0.15,
    shakeFrequencyLow: 6,
    shakeFrequencyMid: 15,
    shakeFrequencyHigh: 35
};
function createCameraState() {
    return {
        currentFOV: CAMERA_TUNING.restFOV,
        initialized: false
    };
}
function updateCameraArm(cameraArm, speedRatio) {
    const dynamicArmLength = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(CAMERA_TUNING.armLength, CAMERA_TUNING.armLengthMax, speedRatio);
    cameraArm.position.set(0, CAMERA_TUNING.armHeight, dynamicArmLength);
}
function applyCameraShake(worldPosition, cachedNoise, elapsedTime, speedRatio) {
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$noise$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateCachedNoise"])(cachedNoise, elapsedTime, CAMERA_TUNING, 3);
    const shakeIntensity = speedRatio * speedRatio;
    if (shakeIntensity > 0.001) {
        worldPosition.x += (cachedNoise.lowX * 0.5 + cachedNoise.midX * 0.3 + cachedNoise.highX * 0.2) * shakeIntensity * CAMERA_TUNING.shakeAmplitudeXY;
        worldPosition.y += (cachedNoise.lowY * 0.5 + cachedNoise.midY * 0.3 + cachedNoise.highY * 0.2) * shakeIntensity * CAMERA_TUNING.shakeAmplitudeXY;
        worldPosition.z += cachedNoise.lowZ * shakeIntensity * CAMERA_TUNING.shakeAmplitudeZ;
    }
}
function updateCameraPosition(camera, cameraArm, worldCamPos) {
    cameraArm.getWorldPosition(worldCamPos);
    camera.position.copy(worldCamPos);
}
function updateCameraLookAt(camera, meshPosition, meshRotationY, lookAtTarget) {
    lookAtTarget.set(meshPosition.x - Math.sin(meshRotationY) * CAMERA_TUNING.lookAheadDistance, meshPosition.y, meshPosition.z - Math.cos(meshRotationY) * CAMERA_TUNING.lookAheadDistance);
    camera.lookAt(lookAtTarget);
}
function updateCameraFOV(camera, cameraState, speedRatio, delta) {
    if (!(camera instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"])) return;
    const targetFOV = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(CAMERA_TUNING.restFOV, CAMERA_TUNING.maxSpeedFOV, speedRatio);
    const fovFactor = 1 - Math.exp(-CAMERA_TUNING.fovSmoothing * delta);
    cameraState.currentFOV = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(cameraState.currentFOV, targetFOV, fovFactor);
    if (Math.abs(camera.fov - cameraState.currentFOV) > 0.1) {
        camera.fov = cameraState.currentFOV;
        camera.updateProjectionMatrix();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/systems/visuals.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CABLE_ATTACH_POINTS",
    ()=>CABLE_ATTACH_POINTS,
    "MESH_TUNING",
    ()=>MESH_TUNING,
    "VISUALS_TUNING",
    ()=>VISUALS_TUNING,
    "createVisualsState",
    ()=>createVisualsState,
    "updateCableEndPoints",
    ()=>updateCableEndPoints,
    "updateCockpitHeight",
    ()=>updateCockpitHeight,
    "updateEngineRoll",
    ()=>updateEngineRoll,
    "updateMeshPosition",
    ()=>updateMeshPosition,
    "updateMeshRotation",
    ()=>updateMeshRotation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
const VISUALS_TUNING = {
    engineRollAngle: Math.PI / 6,
    engineRollSpeed: 8,
    cockpitRestHeight: 0.4,
    cockpitPullHeight: 0,
    cockpitPullSpeed: 4
};
const CABLE_ATTACH_POINTS = {
    leftEngine: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-1.5, 0, 2),
    rightEngine: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1.5, 0, 2),
    leftCockpit: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-0.5, 0, 3.3),
    rightCockpit: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](0.5, 0, 3.3)
};
const MESH_TUNING = {
    hoverHeight: 1.0,
    smoothing: 50
};
function createVisualsState() {
    return {
        currentRoll: 0
    };
}
function updateMeshPosition(mesh, targetX, targetZ, delta, initialized) {
    const targetY = MESH_TUNING.hoverHeight;
    if (!initialized) {
        mesh.position.set(targetX, targetY, targetZ);
        return true;
    }
    const meshFactor = 1 - Math.exp(-MESH_TUNING.smoothing * delta);
    mesh.position.x += (targetX - mesh.position.x) * meshFactor;
    mesh.position.y += (targetY - mesh.position.y) * meshFactor;
    mesh.position.z += (targetZ - mesh.position.z) * meshFactor;
    return true;
}
function updateMeshRotation(mesh, moveAngle) {
    let angleDiff = moveAngle - mesh.rotation.y;
    while(angleDiff > Math.PI)angleDiff -= Math.PI * 2;
    while(angleDiff < -Math.PI)angleDiff += Math.PI * 2;
    mesh.rotation.y += angleDiff * VISUALS_TUNING.engineRollAngle;
}
function updateEngineRoll(engineGroup, visualsState, turn, delta) {
    const targetRoll = -turn * VISUALS_TUNING.engineRollAngle;
    visualsState.currentRoll = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(visualsState.currentRoll, targetRoll, VISUALS_TUNING.engineRollSpeed * delta);
    if (engineGroup) {
        engineGroup.rotation.z = visualsState.currentRoll;
    }
}
function updateCockpitHeight(cockpit, speedRatio, delta) {
    if (!cockpit) return;
    const targetHeight = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(VISUALS_TUNING.cockpitRestHeight, VISUALS_TUNING.cockpitPullHeight, speedRatio);
    cockpit.position.y = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["MathUtils"].lerp(cockpit.position.y, targetHeight, VISUALS_TUNING.cockpitPullSpeed * delta);
}
function updateCableEndPoints(leftCableEnd, rightCableEnd, currentRoll) {
    const cosRoll = Math.cos(currentRoll);
    const sinRoll = Math.sin(currentRoll);
    leftCableEnd.set(CABLE_ATTACH_POINTS.leftEngine.x * cosRoll - CABLE_ATTACH_POINTS.leftEngine.y * sinRoll, CABLE_ATTACH_POINTS.leftEngine.x * sinRoll + CABLE_ATTACH_POINTS.leftEngine.y * cosRoll, CABLE_ATTACH_POINTS.leftEngine.z);
    rightCableEnd.set(CABLE_ATTACH_POINTS.rightEngine.x * cosRoll - CABLE_ATTACH_POINTS.rightEngine.y * sinRoll, CABLE_ATTACH_POINTS.rightEngine.x * sinRoll + CABLE_ATTACH_POINTS.rightEngine.y * cosRoll, CABLE_ATTACH_POINTS.rightEngine.z);
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/PodracerController.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>PodracerController
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+rapier@2.2.0_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_6ebd647fe78f4470d86886578487e5d0/node_modules/@react-three/rapier/dist/react-three-rapier.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export C as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$KeyboardControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+drei@10.7.7_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3__9537d893e8c929732167dca23c4231ae/node_modules/@react-three/drei/web/KeyboardControls.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$Cable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/Cable.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$ExhaustParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/ExhaustParticles.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$DustParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/DustParticles.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$physics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/systems/physics.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$camera$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/systems/camera.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/systems/visuals.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$noise$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/systems/noise.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
function PodracerController({ sphereRadius = 1, cableSegments = 10, position = [
    0,
    3,
    0
], physicsRef, engineGroupRef: externalEngineRef }) {
    _s();
    const internalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const sphereRef = physicsRef ?? internalRef;
    const meshGroupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const internalEngineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const engineGroupRef = externalEngineRef ?? internalEngineRef;
    const cockpitRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const cameraArmRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [, getKeys] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$KeyboardControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useKeyboardControls"])();
    const { camera } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"])();
    const { playerState, setSpeedRatio, addHeat, coolHeat, tickStateTimer, tickOverheatTimer, setIsBoosting, respawn } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])();
    const moveAngleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const visualsState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createVisualsState"])());
    const cameraState = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$camera$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCameraState"])());
    const cachedNoiseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$noise$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createCachedNoise"])());
    const handleCollision = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PodracerController.useCallback[handleCollision]": (payload)=>{
            if (!sphereRef.current || !meshGroupRef.current) return;
            const { playerState, die } = __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"].getState();
            if (playerState !== "alive") return;
            const vel = sphereRef.current.linvel();
            const speed = Math.sqrt(vel.x ** 2 + vel.z ** 2);
            if (speed >= __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["COLLISION_TUNING"].lethalImpactSpeed) {
                die();
            }
        }
    }["PodracerController.useCallback[handleCollision]"], []);
    const leftCableStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PodracerController.useMemo[leftCableStart]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CABLE_ATTACH_POINTS"].leftCockpit.clone()
    }["PodracerController.useMemo[leftCableStart]"], []);
    const leftCableEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PodracerController.useMemo[leftCableEnd]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CABLE_ATTACH_POINTS"].leftEngine.clone()
    }["PodracerController.useMemo[leftCableEnd]"], []);
    const rightCableStart = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PodracerController.useMemo[rightCableStart]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CABLE_ATTACH_POINTS"].rightCockpit.clone()
    }["PodracerController.useMemo[rightCableStart]"], []);
    const rightCableEnd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PodracerController.useMemo[rightCableEnd]": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CABLE_ATTACH_POINTS"].rightEngine.clone()
    }["PodracerController.useMemo[rightCableEnd]"], []);
    const scratchVectors = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "PodracerController.useMemo[scratchVectors]": ()=>({
                targetPos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                worldCamPos: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](),
                lookAtTarget: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]()
            })
    }["PodracerController.useMemo[scratchVectors]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "PodracerController.useFrame": (state, delta)=>{
            if (!sphereRef.current || !meshGroupRef.current || !cameraArmRef.current) return;
            const sphere = sphereRef.current;
            const mesh = meshGroupRef.current;
            const cameraArm = cameraArmRef.current;
            const v = scratchVectors;
            tickStateTimer(delta);
            if (playerState === "respawning") {
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$physics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["resetRigidBody"])(sphere, position);
                moveAngleRef.current = 0;
                mesh.rotation.y = 0;
                visualsState.current.currentRoll = 0;
                respawn();
                return;
            }
            const isDying = playerState === "dying";
            const pos = sphere.translation();
            cameraState.current.initialized = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateMeshPosition"])(mesh, pos.x, pos.z, delta, cameraState.current.initialized);
            const keys = getKeys();
            const forward = (keys.forward ? 1 : 0) - (keys.back ? 1 : 0);
            const turn = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
            const wantsBoost = keys.boost && !isDying;
            const physicsResult = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$physics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updatePhysics"])(sphere, {
                forward,
                turn,
                wantsBoost
            }, moveAngleRef.current, isDying, state.clock.elapsedTime, delta);
            moveAngleRef.current = physicsResult.newMoveAngle;
            setSpeedRatio(physicsResult.speedRatio);
            setIsBoosting(physicsResult.isBoosting);
            if (physicsResult.heatDelta > 0) {
                addHeat(physicsResult.heatDelta);
            } else if (physicsResult.heatDelta < 0) {
                coolHeat(-physicsResult.heatDelta);
            }
            tickOverheatTimer(delta, physicsResult.isBoosting);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$physics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyPhysicsToRigidBody"])(sphere, physicsResult.newVelX, physicsResult.newVelZ);
            let angleDiff = moveAngleRef.current - mesh.rotation.y;
            while(angleDiff > Math.PI)angleDiff -= Math.PI * 2;
            while(angleDiff < -Math.PI)angleDiff += Math.PI * 2;
            mesh.rotation.y += angleDiff * __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$physics$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PHYSICS_TUNING"].driftFactor;
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateEngineRoll"])(engineGroupRef.current, visualsState.current, turn, delta);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateCockpitHeight"])(cockpitRef.current, physicsResult.speedRatio, delta);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateCableEndPoints"])(leftCableEnd, rightCableEnd, visualsState.current.currentRoll);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$camera$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateCameraArm"])(cameraArm, physicsResult.speedRatio);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$camera$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateCameraPosition"])(camera, cameraArm, v.worldCamPos);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$camera$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["applyCameraShake"])(v.worldCamPos, cachedNoiseRef.current, state.clock.elapsedTime, physicsResult.speedRatio);
            camera.position.copy(v.worldCamPos);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$camera$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateCameraLookAt"])(camera, mesh.position, mesh.rotation.y, v.lookAtTarget);
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$camera$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["updateCameraFOV"])(camera, cameraState.current, physicsResult.speedRatio, delta);
        }
    }["PodracerController.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["RigidBody"], {
                ref: sphereRef,
                position: position,
                type: "dynamic",
                colliders: false,
                restitution: 0.3,
                friction: 0.05,
                linearDamping: 0.3,
                angularDamping: 10,
                lockRotations: true,
                canSleep: false,
                ccd: true,
                mass: 1,
                onCollisionEnter: handleCollision,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["BallCollider"], {
                    args: [
                        sphereRadius
                    ]
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                    lineNumber: 203,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                ref: meshGroupRef,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("object3D", {
                        ref: cameraArmRef
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                        lineNumber: 207,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        ref: engineGroupRef,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    -1.5,
                                    0,
                                    0
                                ],
                                castShadow: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            2,
                                            0.5,
                                            4
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                        lineNumber: 211,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "orange"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                        lineNumber: 212,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                lineNumber: 210,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    1.5,
                                    0,
                                    0
                                ],
                                castShadow: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            2,
                                            0.5,
                                            4
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                        lineNumber: 216,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "orange"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                        lineNumber: 217,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                lineNumber: 215,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                                position: [
                                    0,
                                    0,
                                    0
                                ],
                                castShadow: true,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                        args: [
                                            3,
                                            0.2,
                                            0.2
                                        ]
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                        lineNumber: 221,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                        color: "gray"
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                        lineNumber: 222,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                lineNumber: 220,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
                        ref: cockpitRef,
                        position: [
                            0,
                            __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$systems$2f$visuals$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VISUALS_TUNING"].cockpitRestHeight,
                            4
                        ],
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                            castShadow: true,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("boxGeometry", {
                                    args: [
                                        1,
                                        0.5,
                                        2
                                    ]
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                    lineNumber: 228,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                                    color: "blue"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                                    lineNumber: 229,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                            lineNumber: 227,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                        lineNumber: 226,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$Cable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cable"], {
                        startPos: leftCableStart,
                        endPos: leftCableEnd,
                        segments: cableSegments,
                        radius: 0.025
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                        lineNumber: 233,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$Cable$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Cable"], {
                        startPos: rightCableStart,
                        endPos: rightCableEnd,
                        segments: cableSegments,
                        radius: 0.025
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                        lineNumber: 239,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$ExhaustParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ExhaustParticles"], {
                podracerRef: meshGroupRef,
                engineGroupRef: engineGroupRef
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                lineNumber: 247,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$DustParticles$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DustParticles"], {
                podracerRef: meshGroupRef
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/PodracerController.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(PodracerController, "sUmjoXyq96ZFUCIm7MtiDxuBqMI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$KeyboardControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useKeyboardControls"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = PodracerController;
var _c;
__turbopack_context__.k.register(_c, "PodracerController");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/PlayerFollowLight.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlayerFollowLight",
    ()=>PlayerFollowLight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const LIGHT_OFFSET = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](50, 100, 50);
const SHADOW_MAP_SIZE = 4096;
const SHADOW_CAMERA_SIZE = 100;
const SHADOW_CAMERA_FAR = 300;
function PlayerFollowLight({ playerRef, intensity = 1.5 }) {
    _s();
    const lightRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "PlayerFollowLight.useFrame": ()=>{
            if (!lightRef.current || !playerRef.current) return;
            const pos = playerRef.current.translation();
            // Move light to follow player
            lightRef.current.position.set(pos.x + LIGHT_OFFSET.x, pos.y + LIGHT_OFFSET.y, pos.z + LIGHT_OFFSET.z);
            // Point shadow camera at player
            lightRef.current.target.position.set(pos.x, pos.y, pos.z);
            lightRef.current.target.updateMatrixWorld();
        }
    }["PlayerFollowLight.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("directionalLight", {
        ref: lightRef,
        position: [
            LIGHT_OFFSET.x,
            LIGHT_OFFSET.y,
            LIGHT_OFFSET.z
        ],
        intensity: intensity,
        castShadow: true,
        "shadow-mapSize-width": SHADOW_MAP_SIZE,
        "shadow-mapSize-height": SHADOW_MAP_SIZE,
        "shadow-camera-left": -SHADOW_CAMERA_SIZE,
        "shadow-camera-right": SHADOW_CAMERA_SIZE,
        "shadow-camera-top": SHADOW_CAMERA_SIZE,
        "shadow-camera-bottom": -SHADOW_CAMERA_SIZE,
        "shadow-camera-near": 1,
        "shadow-camera-far": SHADOW_CAMERA_FAR,
        "shadow-bias": -0.0005,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("object3D", {
            attach: "target"
        }, void 0, false, {
            fileName: "[project]/apps/web/src/game/components/PlayerFollowLight.tsx",
            lineNumber: 57,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/web/src/game/components/PlayerFollowLight.tsx",
        lineNumber: 42,
        columnNumber: 5
    }, this);
}
_s(PlayerFollowLight, "Rhwz6s7yt2JYXd+0Q5s0JQ02+jk=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = PlayerFollowLight;
var _c;
__turbopack_context__.k.register(_c, "PlayerFollowLight");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/InfiniteGround.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "InfiniteGround",
    ()=>InfiniteGround
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+rapier@2.2.0_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_6ebd647fe78f4470d86886578487e5d0/node_modules/@react-three/rapier/dist/react-three-rapier.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const CHUNK_SIZE = 200;
const RENDER_DISTANCE = 3;
const CHUNK_HALF = CHUNK_SIZE / 2;
const COLLIDER_SIZE = 2000;
function getChunkCoord(worldPos) {
    return Math.floor((worldPos + CHUNK_HALF) / CHUNK_SIZE);
}
function generateChunksAround(centerX, centerZ) {
    const result = [];
    for(let dx = -RENDER_DISTANCE; dx <= RENDER_DISTANCE; dx++){
        for(let dz = -RENDER_DISTANCE; dz <= RENDER_DISTANCE; dz++){
            result.push({
                x: centerX + dx,
                z: centerZ + dz
            });
        }
    }
    return result;
}
const gridVertexShader = `
  varying vec2 vWorldPos;
  void main() {
    vec4 worldPosition = modelMatrix * instanceMatrix * vec4(position, 1.0);
    vWorldPos = worldPosition.xz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;
const gridFragmentShader = `
  varying vec2 vWorldPos;
  uniform vec3 baseColor;
  uniform vec3 lineColor;
  uniform vec3 sectionColor;
  uniform float cellSize;
  uniform float sectionSize;
  uniform float lineWidth;
  uniform float sectionLineWidth;

  void main() {
    vec2 coord = vWorldPos;
    
    vec2 grid = abs(fract(coord / cellSize - 0.5) - 0.5) * cellSize;
    float line = min(grid.x, grid.y);
    float cellLine = 1.0 - smoothstep(0.0, lineWidth, line);
    
    vec2 sectionGrid = abs(fract(coord / sectionSize - 0.5) - 0.5) * sectionSize;
    float sectionLine = min(sectionGrid.x, sectionGrid.y);
    float section = 1.0 - smoothstep(0.0, sectionLineWidth, sectionLine);
    
    vec3 color = baseColor;
    color = mix(color, lineColor, cellLine * 0.3);
    color = mix(color, sectionColor, section * 0.5);
    
    gl_FragColor = vec4(color, 1.0);
  }
`;
function InfiniteGround({ playerRef }) {
    _s();
    const instancedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const groundBodyRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const colliderPosRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        z: 0
    });
    const [chunks, setChunks] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "InfiniteGround.useState": ()=>generateChunksAround(0, 0)
    }["InfiniteGround.useState"]);
    const lastChunkX = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const lastChunkZ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const dummy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "InfiniteGround.useMemo[dummy]": ()=>new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Object3D"]()
    }["InfiniteGround.useMemo[dummy]"], []);
    const maxChunks = (RENDER_DISTANCE * 2 + 1) ** 2;
    const gridMaterial = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "InfiniteGround.useMemo[gridMaterial]": ()=>{
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
                vertexShader: gridVertexShader,
                fragmentShader: gridFragmentShader,
                uniforms: {
                    baseColor: {
                        value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#e5e5e5")
                    },
                    lineColor: {
                        value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#6f6f6f")
                    },
                    sectionColor: {
                        value: new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"]("#9d4b4b")
                    },
                    cellSize: {
                        value: 2.0
                    },
                    sectionSize: {
                        value: 10.0
                    },
                    lineWidth: {
                        value: 0.08
                    },
                    sectionLineWidth: {
                        value: 0.15
                    }
                }
            });
        }
    }["InfiniteGround.useMemo[gridMaterial]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfiniteGround.useEffect": ()=>{
            return ({
                "InfiniteGround.useEffect": ()=>{
                    gridMaterial.dispose();
                }
            })["InfiniteGround.useEffect"];
        }
    }["InfiniteGround.useEffect"], [
        gridMaterial
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "InfiniteGround.useFrame": ()=>{
            if (!playerRef.current) return;
            const pos = playerRef.current.translation();
            const chunkX = getChunkCoord(pos.x);
            const chunkZ = getChunkCoord(pos.z);
            const snappedX = Math.floor(pos.x / COLLIDER_SIZE) * COLLIDER_SIZE;
            const snappedZ = Math.floor(pos.z / COLLIDER_SIZE) * COLLIDER_SIZE;
            if (snappedX !== colliderPosRef.current.x || snappedZ !== colliderPosRef.current.z) {
                colliderPosRef.current = {
                    x: snappedX,
                    z: snappedZ
                };
                if (groundBodyRef.current) {
                    groundBodyRef.current.setTranslation({
                        x: snappedX,
                        y: -0.25,
                        z: snappedZ
                    }, true);
                }
            }
            if (chunkX === lastChunkX.current && chunkZ === lastChunkZ.current) return;
            lastChunkX.current = chunkX;
            lastChunkZ.current = chunkZ;
            setChunks(generateChunksAround(chunkX, chunkZ));
        }
    }["InfiniteGround.useFrame"]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "InfiniteGround.useEffect": ()=>{
            if (!instancedRef.current) return;
            chunks.forEach({
                "InfiniteGround.useEffect": (chunk, i)=>{
                    dummy.position.set(chunk.x * CHUNK_SIZE, 0, chunk.z * CHUNK_SIZE);
                    dummy.rotation.x = -Math.PI / 2;
                    dummy.updateMatrix();
                    instancedRef.current.setMatrixAt(i, dummy.matrix);
                }
            }["InfiniteGround.useEffect"]);
            for(let i = chunks.length; i < maxChunks; i++){
                dummy.position.set(0, -10000, 0);
                dummy.rotation.x = -Math.PI / 2;
                dummy.updateMatrix();
                instancedRef.current.setMatrixAt(i, dummy.matrix);
            }
            instancedRef.current.instanceMatrix.needsUpdate = true;
        }
    }["InfiniteGround.useEffect"], [
        chunks,
        dummy,
        maxChunks
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("instancedMesh", {
                ref: instancedRef,
                args: [
                    undefined,
                    undefined,
                    maxChunks
                ],
                material: gridMaterial,
                receiveShadow: true,
                frustumCulled: false,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("planeGeometry", {
                    args: [
                        CHUNK_SIZE,
                        CHUNK_SIZE
                    ]
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/game/components/InfiniteGround.tsx",
                    lineNumber: 162,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/InfiniteGround.tsx",
                lineNumber: 155,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["RigidBody"], {
                ref: groundBodyRef,
                type: "fixed",
                position: [
                    0,
                    -0.25,
                    0
                ],
                colliders: false,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["CuboidCollider"], {
                    args: [
                        COLLIDER_SIZE,
                        0.25,
                        COLLIDER_SIZE
                    ]
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/game/components/InfiniteGround.tsx",
                    lineNumber: 171,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/InfiniteGround.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(InfiniteGround, "oPXVU2pSCkBbr8V/oPgnWV3ESco=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = InfiniteGround;
var _c;
__turbopack_context__.k.register(_c, "InfiniteGround");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/SpeedEffects.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpeedEffects",
    ()=>SpeedEffects
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$postprocessing$40$3$2e$0$2e$4_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$do_883f50d16df787bb0cdcfe78d910531a$2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+postprocessing@3.0.4_@react-three+fiber@9.5.0_@types+react@19.2.9_react-do_883f50d16df787bb0cdcfe78d910531a/node_modules/@react-three/postprocessing/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$postprocessing$40$6$2e$38$2e$2_three$40$0$2e$182$2e$0$2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/postprocessing@6.38.2_three@0.182.0/node_modules/postprocessing/build/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.10_@types+react@19.2.9_react@19.2.3_use-sync-external-store@1.6.0_react@19.2.3_/node_modules/zustand/esm/react/shallow.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const radialBlurFragmentShader = `
uniform float intensity;
uniform vec2 center;

void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
  if (intensity < 0.001) {
    outputColor = inputColor;
    return;
  }
  
  vec2 dir = uv - center;
  float dist = length(dir);
  
  vec4 color = vec4(0.0);
  float total = 0.0;
  
  const int samples = 5;
  for (int i = 0; i < samples; i++) {
    float t = float(i) / float(samples - 1);
    float weight = 1.0 - t * 0.5;
    
    float offset = t * intensity * dist * 0.15;
    vec2 sampleUV = uv - dir * offset;
    
    sampleUV = clamp(sampleUV, vec2(0.0), vec2(1.0));
    
    color += texture2D(inputBuffer, sampleUV) * weight;
    total += weight;
  }
  
  outputColor = color / total;
}
`;
class RadialBlurEffectImpl extends __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$postprocessing$40$6$2e$38$2e$2_three$40$0$2e$182$2e$0$2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Effect"] {
    constructor({ intensity = 0.0, center = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0.5, 0.5) } = {}){
        super("RadialBlurEffect", radialBlurFragmentShader, {
            blendFunction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$postprocessing$40$6$2e$38$2e$2_three$40$0$2e$182$2e$0$2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BlendFunction"].NORMAL,
            uniforms: new Map([
                [
                    "intensity",
                    new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Uniform"](intensity)
                ],
                [
                    "center",
                    new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Uniform"](center)
                ]
            ])
        });
    }
}
const RadialBlur = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["forwardRef"])(_s(({ intensity = 0, center }, ref)=>{
    _s();
    const effect = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "RadialBlur.useMemo[effect]": ()=>new RadialBlurEffectImpl({
                intensity,
                center
            })
    }["RadialBlur.useMemo[effect]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "RadialBlur.useFrame": ()=>{
            effect.uniforms.get("intensity").value = intensity;
        }
    }["RadialBlur.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("primitive", {
        ref: ref,
        object: effect,
        dispose: null
    }, void 0, false, {
        fileName: "[project]/apps/web/src/game/components/SpeedEffects.tsx",
        lineNumber: 77,
        columnNumber: 12
    }, ("TURBOPACK compile-time value", void 0));
}, "yoHhibyVSVD3FcD0uFOESzVKNHo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
}));
_c = RadialBlur;
RadialBlur.displayName = "RadialBlur";
function SpeedEffects() {
    _s1();
    const speedRatio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])({
        "SpeedEffects.useGameStore[speedRatio]": (state)=>state.speedRatio
    }["SpeedEffects.useGameStore[speedRatio]"]);
    const { heat, isBoosting, playerState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useShallow"])({
        "SpeedEffects.useGameStore.useShallow": (state)=>({
                heat: state.heat,
                isBoosting: state.isBoosting,
                playerState: state.playerState
            })
    }["SpeedEffects.useGameStore.useShallow"]));
    const isDying = playerState === "dying";
    const smoothedSpeedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const smoothedBoostRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const chromaticOffsetRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector2"](0, 0));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "SpeedEffects.useFrame": (_, delta)=>{
            const smoothing = 1 - Math.exp(-3 * delta);
            smoothedSpeedRef.current += (speedRatio - smoothedSpeedRef.current) * smoothing;
            const targetBoost = isBoosting ? 1 : 0;
            smoothedBoostRef.current += (targetBoost - smoothedBoostRef.current) * smoothing;
            const heatRatio = heat / __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].maxHeat;
            const chromaticOffset = smoothedSpeedRef.current * 0.008 + smoothedBoostRef.current * 0.006 + heatRatio * 0.004;
            chromaticOffsetRef.current.set(chromaticOffset, chromaticOffset);
        }
    }["SpeedEffects.useFrame"]);
    const boostIntensity = smoothedBoostRef.current;
    const blowoutFlash = isDying ? 0.3 : 0;
    const radialBlurIntensity = smoothedSpeedRef.current * 1.2 + boostIntensity * 0.8;
    const vignetteDarkness = 0.3 + smoothedSpeedRef.current * 0.5 + boostIntensity * 0.2 + blowoutFlash;
    const vignetteOffset = 0.2 + smoothedSpeedRef.current * 0.3 + boostIntensity * 0.15;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$postprocessing$40$3$2e$0$2e$4_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$do_883f50d16df787bb0cdcfe78d910531a$2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EffectComposer"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RadialBlur, {
                intensity: radialBlurIntensity
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/SpeedEffects.tsx",
                lineNumber: 120,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$postprocessing$40$3$2e$0$2e$4_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$do_883f50d16df787bb0cdcfe78d910531a$2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ChromaticAberration"], {
                blendFunction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$postprocessing$40$6$2e$38$2e$2_three$40$0$2e$182$2e$0$2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BlendFunction"].NORMAL,
                offset: chromaticOffsetRef.current,
                radialModulation: true,
                modulationOffset: 0.5
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/SpeedEffects.tsx",
                lineNumber: 122,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$postprocessing$40$3$2e$0$2e$4_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$do_883f50d16df787bb0cdcfe78d910531a$2f$node_modules$2f40$react$2d$three$2f$postprocessing$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vignette"], {
                offset: vignetteOffset,
                darkness: vignetteDarkness,
                eskil: false,
                blendFunction: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$postprocessing$40$6$2e$38$2e$2_three$40$0$2e$182$2e$0$2f$node_modules$2f$postprocessing$2f$build$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BlendFunction"].NORMAL
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/SpeedEffects.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/SpeedEffects.tsx",
        lineNumber: 119,
        columnNumber: 5
    }, this);
}
_s1(SpeedEffects, "yaTVCszOuk0bYbSEFfzmz0gkDII=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c1 = SpeedEffects;
var _c, _c1;
__turbopack_context__.k.register(_c, "RadialBlur");
__turbopack_context__.k.register(_c1, "SpeedEffects");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/SpeedLines.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpeedLines",
    ()=>SpeedLines
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const LINE_COUNT = 25;
const SPEED_THRESHOLD = 0.25;
const TUNING = {
    baseSpeed: 0.3,
    speedMultiplier: 2.5,
    lineSpeedMin: 1.2,
    lineSpeedRange: 1.5,
    lineLengthMin: 0.15,
    lineLengthRange: 0.35,
    innerRadiusStart: 0.3,
    innerRadiusGrowth: 0.6,
    outerRadiusBase: 1.5,
    outerRadiusSpeedBonus: 3,
    fadeInRate: 4,
    fadeOutPower: 0.5,
    alphaInner: 0.7,
    alphaOuter: 1.0,
    globalOpacity: 0.8
};
function SpeedLines() {
    _s();
    const meshRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const speedRatio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])({
        "SpeedLines.useGameStore[speedRatio]": (state)=>state.speedRatio
    }["SpeedLines.useGameStore[speedRatio]"]);
    const lines = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(Array.from({
        length: LINE_COUNT
    }, {
        "SpeedLines.useRef[lines]": ()=>({
                angle: Math.random() * Math.PI * 2,
                progress: Math.random(),
                speed: 0.8 + Math.random() * 1.2,
                length: 0.1 + Math.random() * 0.2
            })
    }["SpeedLines.useRef[lines]"]));
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SpeedLines.useMemo[geometry]": ()=>{
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            const positions = new Float32Array(LINE_COUNT * 6);
            const alphas = new Float32Array(LINE_COUNT * 2);
            geo.setAttribute("position", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](positions, 3));
            geo.setAttribute("alpha", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](alphas, 1));
            return geo;
        }
    }["SpeedLines.useMemo[geometry]"], []);
    const material = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "SpeedLines.useMemo[material]": ()=>{
            return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
                uniforms: {
                    uOpacity: {
                        value: 0
                    }
                },
                vertexShader: `
        attribute float alpha;
        varying float vAlpha;
        
        void main() {
          vAlpha = alpha;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
                fragmentShader: `
        uniform float uOpacity;
        varying float vAlpha;
        
        void main() {
          gl_FragColor = vec4(1.0, 1.0, 1.0, vAlpha * uOpacity);
        }
      `,
                transparent: true,
                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"],
                depthTest: false,
                depthWrite: false
            });
        }
    }["SpeedLines.useMemo[material]"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SpeedLines.useEffect": ()=>{
            return ({
                "SpeedLines.useEffect": ()=>{
                    geometry.dispose();
                    material.dispose();
                }
            })["SpeedLines.useEffect"];
        }
    }["SpeedLines.useEffect"], [
        geometry,
        material
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "SpeedLines.useFrame": (_, delta)=>{
            const effectStrength = Math.max(0, (speedRatio - SPEED_THRESHOLD) / (1 - SPEED_THRESHOLD));
            material.uniforms.uOpacity.value = effectStrength * TUNING.globalOpacity;
            if (effectStrength <= 0) return;
            const positions = geometry.attributes.position.array;
            const alphas = geometry.attributes.alpha.array;
            for(let i = 0; i < LINE_COUNT; i++){
                const line = lines.current[i];
                line.progress += line.speed * delta * (TUNING.baseSpeed + effectStrength * TUNING.speedMultiplier);
                if (line.progress > 1) {
                    line.progress = 0;
                    line.angle = Math.random() * Math.PI * 2;
                    line.speed = TUNING.lineSpeedMin + Math.random() * TUNING.lineSpeedRange;
                    line.length = TUNING.lineLengthMin + Math.random() * TUNING.lineLengthRange;
                }
                const innerRadius = TUNING.innerRadiusStart + line.progress * TUNING.innerRadiusGrowth;
                const outerRadius = innerRadius + line.length * (TUNING.outerRadiusBase + effectStrength * TUNING.outerRadiusSpeedBonus);
                const cos = Math.cos(line.angle);
                const sin = Math.sin(line.angle);
                const idx = i * 6;
                positions[idx] = cos * innerRadius;
                positions[idx + 1] = sin * innerRadius;
                positions[idx + 2] = 0;
                positions[idx + 3] = cos * outerRadius;
                positions[idx + 4] = sin * outerRadius;
                positions[idx + 5] = 0;
                const alphaIdx = i * 2;
                const fadeIn = Math.min(line.progress * TUNING.fadeInRate, 1);
                const fadeOut = 1 - Math.pow(line.progress, TUNING.fadeOutPower);
                alphas[alphaIdx] = fadeIn * fadeOut * TUNING.alphaInner;
                alphas[alphaIdx + 1] = fadeIn * fadeOut * TUNING.alphaOuter;
            }
            geometry.attributes.position.needsUpdate = true;
            geometry.attributes.alpha.needsUpdate = true;
        }
    }["SpeedLines.useFrame"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("lineSegments", {
        ref: meshRef,
        geometry: geometry,
        material: material,
        frustumCulled: false
    }, void 0, false, {
        fileName: "[project]/apps/web/src/game/components/SpeedLines.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
}
_s(SpeedLines, "TTqBCwKW+pGFeIsw5WvN/Zb9PUU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = SpeedLines;
var _c;
__turbopack_context__.k.register(_c, "SpeedLines");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/audio/AudioListenerSync.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "AudioListenerSync",
    ()=>AudioListenerSync
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export C as useThree>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const _forward = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
const _up = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
function AudioListenerSync() {
    _s();
    const { camera } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"])();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "AudioListenerSync.useFrame": ()=>{
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].positionX.value = camera.position.x;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].positionY.value = camera.position.y;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].positionZ.value = camera.position.z;
            _forward.set(0, 0, -1).applyQuaternion(camera.quaternion);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].forwardX.value = _forward.x;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].forwardY.value = _forward.y;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].forwardZ.value = _forward.z;
            _up.set(0, 1, 0).applyQuaternion(camera.quaternion);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].upX.value = _up.x;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].upY.value = _up.y;
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Listener"].upZ.value = _up.z;
        }
    }["AudioListenerSync.useFrame"]);
    return null;
}
_s(AudioListenerSync, "K6LkdZnP8OJ6UK0tVtTtxiafG3Y=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__C__as__useThree$3e$__["useThree"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = AudioListenerSync;
var _c;
__turbopack_context__.k.register(_c, "AudioListenerSync");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/audio/SpatialEngineSynth.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpatialEngineSynth",
    ()=>SpatialEngineSynth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$channel$2f$Panner3D$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/component/channel/Panner3D.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$effect$2f$Distortion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/effect/Distortion.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/core/context/Gain.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/component/filter/Filter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$Oscillator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/source/oscillator/Oscillator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/source/Noise.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$LFO$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/source/oscillator/LFO.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/core/index.js [app-client] (ecmascript)");
;
const TUNING = {
    // Core engine tone - multiple detuned oscillators for thickness
    core: {
        baseFreq: 55,
        maxFreq: 140,
        detuneSpread: 8,
        volume: -14
    },
    // High whine layer
    whine: {
        baseFreq: 220,
        maxFreq: 880,
        volume: -22
    },
    // Filtered noise for texture/grit
    noise: {
        filterBaseFreq: 200,
        filterMaxFreq: 1200,
        filterQ: 2,
        volume: -18
    },
    // Sub bass you feel more than hear
    sub: {
        baseFreq: 28,
        maxFreq: 55,
        volume: -10
    },
    // Formant filter - gives vocal/throaty character
    formant: {
        baseFreq: 400,
        maxFreq: 1800,
        Q: 4
    },
    // LFO modulation for organic imperfection
    lfo: {
        rate: 4.5,
        pitchDepth: 3,
        ampDepth: 0.08
    },
    // Boost additions
    boost: {
        noiseVolume: -12,
        subVolume: -8,
        filterBoost: 600
    },
    // Saturation for warmth
    saturation: {
        amount: 0.3
    },
    spatial: {
        refDistance: 3,
        rolloffFactor: 1.0,
        maxDistance: 100
    }
};
class SpatialEngineSynth {
    panner;
    masterGain;
    saturation;
    // Core engine - 3 detuned oscillators
    coreOscs = [];
    coreGain;
    // High whine
    whine;
    whineGain;
    // Filtered noise texture
    noise;
    noiseFilter;
    noiseGain;
    // Sub bass
    sub;
    subGain;
    // Formant filter on the mix
    formantFilter;
    // LFO for modulation
    lfo;
    lfoGain;
    // Boost layers
    boostNoise;
    boostNoiseFilter;
    boostNoiseGain;
    smoothedSpeed = 0;
    smoothedBoost = 0;
    smoothedHeat = 0;
    isStarted = false;
    constructor(){
        this.panner = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$channel$2f$Panner3D$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panner3D"]({
            panningModel: "HRTF",
            distanceModel: "inverse",
            refDistance: TUNING.spatial.refDistance,
            rolloffFactor: TUNING.spatial.rolloffFactor,
            maxDistance: TUNING.spatial.maxDistance
        }).toDestination();
        this.saturation = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$effect$2f$Distortion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Distortion"]({
            distortion: TUNING.saturation.amount,
            oversample: "2x"
        }).connect(this.panner);
        this.masterGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0.7).connect(this.saturation);
        this.formantFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
            type: "bandpass",
            frequency: TUNING.formant.baseFreq,
            Q: TUNING.formant.Q
        }).connect(this.masterGain);
        // Also route some signal around the formant for fullness
        const dryMix = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0.6).connect(this.masterGain);
        // Core engine - 3 detuned sawtooth oscillators
        this.coreGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).connect(this.formantFilter);
        this.coreGain.connect(dryMix);
        for(let i = 0; i < 3; i++){
            const detune = (i - 1) * TUNING.core.detuneSpread;
            const osc = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$Oscillator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Oscillator"]({
                type: "sawtooth",
                frequency: TUNING.core.baseFreq,
                detune
            }).connect(this.coreGain);
            this.coreOscs.push(osc);
        }
        // High whine - triangle for smoother high end
        this.whineGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).connect(this.formantFilter);
        this.whine = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$Oscillator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Oscillator"]({
            type: "triangle",
            frequency: TUNING.whine.baseFreq
        }).connect(this.whineGain);
        // Filtered noise for texture
        this.noiseGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).connect(dryMix);
        this.noiseFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
            type: "bandpass",
            frequency: TUNING.noise.filterBaseFreq,
            Q: TUNING.noise.filterQ
        }).connect(this.noiseGain);
        this.noise = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"]("pink").connect(this.noiseFilter);
        // Sub bass - pure sine
        this.subGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).connect(this.masterGain);
        this.sub = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$Oscillator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Oscillator"]({
            type: "sine",
            frequency: TUNING.sub.baseFreq
        }).connect(this.subGain);
        // LFO for pitch/amp modulation
        this.lfoGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](TUNING.lfo.pitchDepth);
        this.lfo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$LFO$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LFO"]({
            frequency: TUNING.lfo.rate,
            min: -1,
            max: 1
        }).connect(this.lfoGain);
        // Connect LFO to oscillator detunes
        this.coreOscs.forEach((osc)=>{
            this.lfoGain.connect(osc.detune);
        });
        this.lfoGain.connect(this.whine.detune);
        // Boost noise layer
        this.boostNoiseGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).connect(this.masterGain);
        this.boostNoiseFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
            type: "lowpass",
            frequency: 600,
            Q: 1
        }).connect(this.boostNoiseGain);
        this.boostNoise = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"]("brown").connect(this.boostNoiseFilter);
    }
    start() {
        if (this.isStarted) return;
        this.coreOscs.forEach((osc)=>osc.start());
        this.whine.start();
        this.noise.start();
        this.sub.start();
        this.lfo.start();
        this.boostNoise.start();
        this.isStarted = true;
    }
    stop() {
        if (!this.isStarted) return;
        this.coreOscs.forEach((osc)=>osc.stop());
        this.whine.stop();
        this.noise.stop();
        this.sub.stop();
        this.lfo.stop();
        this.boostNoise.stop();
        this.isStarted = false;
    }
    updatePosition(worldPos) {
        this.panner.positionX.value = worldPos.x;
        this.panner.positionY.value = worldPos.y;
        this.panner.positionZ.value = worldPos.z;
    }
    update(params, delta) {
        if (!this.isStarted) return;
        const smoothing = 1 - Math.exp(-6 * delta);
        const fastSmoothing = 1 - Math.exp(-12 * delta);
        this.smoothedSpeed += (params.speedRatio - this.smoothedSpeed) * smoothing;
        this.smoothedBoost += ((params.isBoosting ? 1 : 0) - this.smoothedBoost) * fastSmoothing;
        this.smoothedHeat += (params.heatRatio - this.smoothedHeat) * smoothing;
        const s = this.smoothedSpeed;
        const b = this.smoothedBoost;
        const h = this.smoothedHeat;
        if (params.isDying) {
            this.masterGain.gain.rampTo(0.15, 0.2);
            // Pitch drop on death
            const deathFreq = TUNING.core.baseFreq * 0.5;
            this.coreOscs.forEach((osc)=>osc.frequency.rampTo(deathFreq, 0.3));
            this.sub.frequency.rampTo(20, 0.3);
            return;
        }
        this.masterGain.gain.rampTo(0.7, 0.1);
        // Core frequency scales with speed
        const coreFreq = TUNING.core.baseFreq + s * (TUNING.core.maxFreq - TUNING.core.baseFreq);
        this.coreOscs.forEach((osc)=>osc.frequency.rampTo(coreFreq, 0.08));
        // Core volume
        const coreVol = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dbToGain"](TUNING.core.volume) * (0.4 + s * 0.6);
        this.coreGain.gain.rampTo(coreVol, 0.08);
        // Whine frequency and volume
        const whineFreq = TUNING.whine.baseFreq + s * (TUNING.whine.maxFreq - TUNING.whine.baseFreq);
        const whineVol = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dbToGain"](TUNING.whine.volume) * s;
        this.whine.frequency.rampTo(whineFreq, 0.08);
        this.whineGain.gain.rampTo(whineVol, 0.08);
        // Noise filter opens with speed
        const noiseFilterFreq = TUNING.noise.filterBaseFreq + s * (TUNING.noise.filterMaxFreq - TUNING.noise.filterBaseFreq);
        const noiseVol = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dbToGain"](TUNING.noise.volume) * (0.3 + s * 0.7);
        this.noiseFilter.frequency.rampTo(noiseFilterFreq, 0.08);
        this.noiseGain.gain.rampTo(noiseVol, 0.08);
        // Sub bass
        const subFreq = TUNING.sub.baseFreq + s * (TUNING.sub.maxFreq - TUNING.sub.baseFreq);
        const subVol = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dbToGain"](TUNING.sub.volume) * (0.5 + s * 0.5);
        this.sub.frequency.rampTo(subFreq, 0.08);
        this.subGain.gain.rampTo(subVol, 0.08);
        // Formant filter sweeps with speed - gives that vocal quality
        const formantFreq = TUNING.formant.baseFreq + s * (TUNING.formant.maxFreq - TUNING.formant.baseFreq);
        this.formantFilter.frequency.rampTo(formantFreq, 0.1);
        // LFO rate increases slightly with speed for more urgency
        this.lfo.frequency.rampTo(TUNING.lfo.rate + s * 2, 0.1);
        // Boost adds more noise and opens filter
        const boostNoiseVol = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dbToGain"](TUNING.boost.noiseVolume) * b;
        const boostFilterFreq = 600 + b * TUNING.boost.filterBoost;
        this.boostNoiseGain.gain.rampTo(boostNoiseVol, 0.15);
        this.boostNoiseFilter.frequency.rampTo(boostFilterFreq, 0.15);
        // Heat increases saturation and adds instability
        const heatSaturation = TUNING.saturation.amount + h * 0.4;
        this.saturation.distortion = heatSaturation;
        // Heat also increases LFO depth for more wobble
        const heatLfoDepth = TUNING.lfo.pitchDepth + h * 8;
        this.lfoGain.gain.rampTo(heatLfoDepth, 0.1);
    }
    dispose() {
        this.stop();
        this.coreOscs.forEach((osc)=>osc.dispose());
        this.coreGain.dispose();
        this.whine.dispose();
        this.whineGain.dispose();
        this.noise.dispose();
        this.noiseFilter.dispose();
        this.noiseGain.dispose();
        this.sub.dispose();
        this.subGain.dispose();
        this.formantFilter.dispose();
        this.lfo.dispose();
        this.lfoGain.dispose();
        this.boostNoise.dispose();
        this.boostNoiseFilter.dispose();
        this.boostNoiseGain.dispose();
        this.saturation.dispose();
        this.masterGain.dispose();
        this.panner.dispose();
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/audio/SpatialEngineAudio.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SpatialEngineAudio",
    ()=>SpatialEngineAudio
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/events-5a94e5eb.esm.js [app-client] (ecmascript) <export D as useFrame>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.10_@types+react@19.2.9_react@19.2.3_use-sync-external-store@1.6.0_react@19.2.3_/node_modules/zustand/esm/react/shallow.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/core/context/Gain.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/component/filter/Filter.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$Oscillator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/source/oscillator/Oscillator.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/source/Noise.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$channel$2f$Panner$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/component/channel/Panner.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$LFO$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/source/oscillator/LFO.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$Global$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/core/Global.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$instrument$2f$Synth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/instrument/Synth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$instrument$2f$NoiseSynth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/tone@15.1.22/node_modules/tone/build/esm/instrument/NoiseSynth.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$audio$2f$SpatialEngineSynth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/audio/SpatialEngineSynth.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const LEFT_ENGINE_OFFSET = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](-1.5, 0, -1);
const RIGHT_ENGINE_OFFSET = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"](1.5, 0, -1);
const _leftWorldPos = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
const _rightWorldPos = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Vector3"]();
function SpatialEngineAudio({ engineGroupRef }) {
    _s();
    const { speedRatio, isBoosting, heat, heatState, playerState, overheatBoostTime } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useShallow"])({
        "SpatialEngineAudio.useGameStore.useShallow": (state)=>({
                speedRatio: state.speedRatio,
                isBoosting: state.isBoosting,
                heat: state.heat,
                heatState: state.heatState,
                playerState: state.playerState,
                overheatBoostTime: state.overheatBoostTime
            })
    }["SpatialEngineAudio.useGameStore.useShallow"]));
    const leftSynthRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const rightSynthRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const isStartedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const prevIsDyingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const prevBoostingRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    const lastBeepTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const lastGustTimeRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0);
    const gustIntervalRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(0.8);
    // Warning system refs
    const warningOsc1Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const warningOsc2Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const warningGainRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const warningFilterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Wind system refs - base layer (distant sand)
    const windBaseNoiseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const windBaseFilterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const windBaseGainRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Wind gusts - swooshy air movement
    const gustNoiseRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gustFilterRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gustGainRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gustLFORef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const gustPannerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "SpatialEngineAudio.useEffect": ()=>{
            const leftSynth = new __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$audio$2f$SpatialEngineSynth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpatialEngineSynth"]();
            const rightSynth = new __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$audio$2f$SpatialEngineSynth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpatialEngineSynth"]();
            // Warning beeps - dual oscillator for richer tone
            const warningGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).toDestination();
            const warningFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
                type: "bandpass",
                frequency: 2000,
                Q: 2
            }).connect(warningGain);
            const warningOsc1 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$Oscillator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Oscillator"]({
                type: "sine",
                frequency: 880
            }).connect(warningFilter);
            const warningOsc2 = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$Oscillator$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Oscillator"]({
                type: "sine",
                frequency: 1320
            }).connect(warningFilter);
            // Wind base layer - low rumble of sand/distant air
            const windBaseGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).toDestination();
            const windBaseFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
                type: "lowpass",
                frequency: 400,
                Q: 0.3
            }).connect(windBaseGain);
            const windBaseNoise = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"]("brown").connect(windBaseFilter);
            // Wind gusts - swooshy filtered noise with LFO modulation
            const gustPanner = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$channel$2f$Panner$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Panner"](0).toDestination();
            const gustGain = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$context$2f$Gain$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Gain"](0).connect(gustPanner);
            const gustFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
                type: "bandpass",
                frequency: 800,
                Q: 1.5
            }).connect(gustGain);
            const gustNoise = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"]("pink").connect(gustFilter);
            // LFO to modulate gust filter for swooshing effect
            const gustLFO = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$oscillator$2f$LFO$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LFO"]({
                frequency: 0.8,
                min: 400,
                max: 1800,
                type: "sine"
            }).connect(gustFilter.frequency);
            leftSynthRef.current = leftSynth;
            rightSynthRef.current = rightSynth;
            warningOsc1Ref.current = warningOsc1;
            warningOsc2Ref.current = warningOsc2;
            warningGainRef.current = warningGain;
            warningFilterRef.current = warningFilter;
            windBaseNoiseRef.current = windBaseNoise;
            windBaseFilterRef.current = windBaseFilter;
            windBaseGainRef.current = windBaseGain;
            gustNoiseRef.current = gustNoise;
            gustFilterRef.current = gustFilter;
            gustGainRef.current = gustGain;
            gustLFORef.current = gustLFO;
            gustPannerRef.current = gustPanner;
            const startAudio = {
                "SpatialEngineAudio.useEffect.startAudio": async ()=>{
                    if (isStartedRef.current) return;
                    await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$core$2f$Global$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["start"]();
                    leftSynth.start();
                    rightSynth.start();
                    warningOsc1.start();
                    warningOsc2.start();
                    windBaseNoise.start();
                    gustNoise.start();
                    gustLFO.start();
                    isStartedRef.current = true;
                }
            }["SpatialEngineAudio.useEffect.startAudio"];
            const handleInteraction = {
                "SpatialEngineAudio.useEffect.handleInteraction": ()=>{
                    startAudio();
                    document.removeEventListener("click", handleInteraction);
                    document.removeEventListener("keydown", handleInteraction);
                }
            }["SpatialEngineAudio.useEffect.handleInteraction"];
            document.addEventListener("click", handleInteraction);
            document.addEventListener("keydown", handleInteraction);
            return ({
                "SpatialEngineAudio.useEffect": ()=>{
                    document.removeEventListener("click", handleInteraction);
                    document.removeEventListener("keydown", handleInteraction);
                    leftSynth.dispose();
                    rightSynth.dispose();
                    warningOsc1.dispose();
                    warningOsc2.dispose();
                    warningGain.dispose();
                    warningFilter.dispose();
                    windBaseNoise.dispose();
                    windBaseFilter.dispose();
                    windBaseGain.dispose();
                    gustNoise.dispose();
                    gustFilter.dispose();
                    gustGain.dispose();
                    gustLFO.dispose();
                    gustPanner.dispose();
                }
            })["SpatialEngineAudio.useEffect"];
        }
    }["SpatialEngineAudio.useEffect"], []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"])({
        "SpatialEngineAudio.useFrame": (state, delta)=>{
            if (!isStartedRef.current) return;
            if (!engineGroupRef.current) return;
            const leftSynth = leftSynthRef.current;
            const rightSynth = rightSynthRef.current;
            if (!leftSynth || !rightSynth) return;
            const engineGroup = engineGroupRef.current;
            const now = state.clock.elapsedTime;
            _leftWorldPos.copy(LEFT_ENGINE_OFFSET);
            engineGroup.localToWorld(_leftWorldPos);
            leftSynth.updatePosition(_leftWorldPos);
            _rightWorldPos.copy(RIGHT_ENGINE_OFFSET);
            engineGroup.localToWorld(_rightWorldPos);
            rightSynth.updatePosition(_rightWorldPos);
            const isDying = playerState === "dying";
            const params = {
                speedRatio,
                isBoosting,
                heatRatio: heat / __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].maxHeat,
                isOverheated: heatState === "overheated",
                isDying
            };
            leftSynth.update(params, delta);
            rightSynth.update(params, delta);
            // Wind base layer - constant low rumble
            if (windBaseGainRef.current && windBaseFilterRef.current) {
                const baseVol = isDying ? 0 : speedRatio * 0.04;
                const baseFreq = 200 + speedRatio * 300;
                windBaseGainRef.current.gain.rampTo(baseVol, 0.15);
                windBaseFilterRef.current.frequency.rampTo(baseFreq, 0.15);
            }
            // Wind gusts - swooshing air with variable intensity
            if (gustGainRef.current && gustFilterRef.current && gustLFORef.current && gustPannerRef.current) {
                const gustBaseVol = isDying ? 0 : speedRatio * 0.08;
                const lfoRate = 0.5 + speedRatio * 2.5;
                // Random gust bursts
                if (now - lastGustTimeRef.current > gustIntervalRef.current && speedRatio > 0.2) {
                    const gustIntensity = 0.5 + Math.random() * 0.5;
                    gustGainRef.current.gain.rampTo(gustBaseVol * gustIntensity * 2, 0.08);
                    gustGainRef.current.gain.rampTo(gustBaseVol, 0.4);
                    // Random pan for spatial effect
                    const panTarget = (Math.random() - 0.5) * 1.5;
                    gustPannerRef.current.pan.rampTo(panTarget, 0.1);
                    gustPannerRef.current.pan.rampTo(0, 0.5);
                    // Randomize next gust interval based on speed
                    gustIntervalRef.current = (0.3 + Math.random() * 0.6) / (0.5 + speedRatio);
                    lastGustTimeRef.current = now;
                }
                gustGainRef.current.gain.rampTo(gustBaseVol, 0.2);
                gustLFORef.current.frequency.rampTo(lfoRate, 0.1);
            }
            // Boost ignition - layered whoosh
            const justStartedBoosting = isBoosting && !prevBoostingRef.current && !isDying;
            if (justStartedBoosting) {
                // Main whoosh - filtered noise sweep
                const whooshFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
                    type: "bandpass",
                    frequency: 300,
                    Q: 1.2
                }).toDestination();
                const whoosh = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"]("pink").connect(whooshFilter);
                whoosh.volume.value = -14;
                whoosh.start();
                whooshFilter.frequency.rampTo(1600, 0.12);
                whooshFilter.frequency.rampTo(500, 0.25);
                // Sub thump
                const thump = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$instrument$2f$Synth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Synth"]({
                    oscillator: {
                        type: "sine"
                    },
                    envelope: {
                        attack: 0.005,
                        decay: 0.12,
                        sustain: 0,
                        release: 0.08
                    }
                }).toDestination();
                thump.volume.value = -10;
                thump.triggerAttackRelease(45, 0.12);
                setTimeout({
                    "SpatialEngineAudio.useFrame": ()=>{
                        whoosh.stop();
                        whoosh.dispose();
                        whooshFilter.dispose();
                        thump.dispose();
                    }
                }["SpatialEngineAudio.useFrame"], 500);
            }
            prevBoostingRef.current = isBoosting;
            // Death explosion - big layered impact
            const justStartedDying = isDying && !prevIsDyingRef.current;
            if (justStartedDying) {
                // Initial crack/snap
                const crack = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$instrument$2f$NoiseSynth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["NoiseSynth"]({
                    noise: {
                        type: "white"
                    },
                    envelope: {
                        attack: 0.001,
                        decay: 0.05,
                        sustain: 0,
                        release: 0.02
                    }
                }).toDestination();
                crack.volume.value = -6;
                crack.triggerAttackRelease("32n");
                // Main explosion body
                const bodyFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
                    type: "lowpass",
                    frequency: 800,
                    Q: 0.5
                }).toDestination();
                const body = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"]("brown").connect(bodyFilter);
                body.volume.value = -4;
                body.start();
                bodyFilter.frequency.rampTo(200, 0.8);
                // Sub boom
                const boom = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$instrument$2f$Synth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Synth"]({
                    oscillator: {
                        type: "sine"
                    },
                    envelope: {
                        attack: 0.01,
                        decay: 0.6,
                        sustain: 0,
                        release: 0.4
                    }
                }).toDestination();
                boom.volume.value = -4;
                boom.triggerAttackRelease(35, 0.8);
                // Debris scatter - high frequency crackle
                const debrisFilter = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$component$2f$filter$2f$Filter$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Filter"]({
                    type: "bandpass",
                    frequency: 2000,
                    Q: 2
                }).toDestination();
                const debris = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$source$2f$Noise$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Noise"]("pink").connect(debrisFilter);
                debris.volume.value = -12;
                debris.start();
                // Resonant ring-out
                const ring = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$instrument$2f$Synth$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Synth"]({
                    oscillator: {
                        type: "triangle"
                    },
                    envelope: {
                        attack: 0.01,
                        decay: 1.2,
                        sustain: 0,
                        release: 0.5
                    }
                }).toDestination();
                ring.volume.value = -18;
                ring.triggerAttackRelease(120, 1.0);
                setTimeout({
                    "SpatialEngineAudio.useFrame": ()=>{
                        body.stop();
                        debris.stop();
                        crack.dispose();
                        body.dispose();
                        bodyFilter.dispose();
                        boom.dispose();
                        debris.dispose();
                        debrisFilter.dispose();
                        ring.dispose();
                    }
                }["SpatialEngineAudio.useFrame"], 2000);
            }
            prevIsDyingRef.current = isDying;
            // Overheat warning - dual tone beeps with filter sweep
            if (!isDying && heatState === "overheated" && overheatBoostTime >= __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].overheatWarningTime) {
                if (now - lastBeepTimeRef.current >= 0.18) {
                    if (warningGainRef.current && warningFilterRef.current) {
                        // Beep envelope
                        warningGainRef.current.gain.cancelScheduledValues(now);
                        warningGainRef.current.gain.setValueAtTime(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["now"]());
                        warningGainRef.current.gain.linearRampToValueAtTime(0.12, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["now"]() + 0.01);
                        warningGainRef.current.gain.linearRampToValueAtTime(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["now"]() + 0.1);
                        // Filter sweep for urgency
                        warningFilterRef.current.frequency.cancelScheduledValues(now);
                        warningFilterRef.current.frequency.setValueAtTime(1500, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["now"]());
                        warningFilterRef.current.frequency.linearRampToValueAtTime(2500, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["now"]() + 0.05);
                        warningFilterRef.current.frequency.linearRampToValueAtTime(1800, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$tone$40$15$2e$1$2e$22$2f$node_modules$2f$tone$2f$build$2f$esm$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["now"]() + 0.1);
                    }
                    lastBeepTimeRef.current = now;
                }
            }
        }
    }["SpatialEngineAudio.useFrame"]);
    return null;
}
_s(SpatialEngineAudio, "eZMPM1Na5fTwYUFcEkV2YfODtas=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$events$2d$5a94e5eb$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__D__as__useFrame$3e$__["useFrame"]
    ];
});
_c = SpatialEngineAudio;
var _c;
__turbopack_context__.k.register(_c, "SpatialEngineAudio");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/components/DesertTerrain.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DesertTerrain",
    ()=>DesertTerrain
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/three@0.182.0/node_modules/three/build/three.core.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+rapier@2.2.0_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_6ebd647fe78f4470d86886578487e5d0/node_modules/@react-three/rapier/dist/react-three-rapier.esm.js [app-client] (ecmascript) <locals>");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
;
function simplex2D(x, y) {
    const F2 = 0.5 * (Math.sqrt(3) - 1);
    const G2 = (3 - Math.sqrt(3)) / 6;
    const s = (x + y) * F2;
    const i = Math.floor(x + s);
    const j = Math.floor(y + s);
    const t = (i + j) * G2;
    const X0 = i - t;
    const Y0 = j - t;
    const x0 = x - X0;
    const y0 = y - Y0;
    const i1 = x0 > y0 ? 1 : 0;
    const j1 = x0 > y0 ? 0 : 1;
    const x1 = x0 - i1 + G2;
    const y1 = y0 - j1 + G2;
    const x2 = x0 - 1 + 2 * G2;
    const y2 = y0 - 1 + 2 * G2;
    const hash = (n)=>{
        const h = Math.sin(n * 127.1 + n * 311.7) * 43758.5453;
        return h - Math.floor(h);
    };
    const grad = (h, gx, gy)=>{
        const angle = h * Math.PI * 2;
        return Math.cos(angle) * gx + Math.sin(angle) * gy;
    };
    let n0 = 0, n1 = 0, n2 = 0;
    let t0 = 0.5 - x0 * x0 - y0 * y0;
    if (t0 >= 0) {
        t0 *= t0;
        n0 = t0 * t0 * grad(hash(i + j * 57), x0, y0);
    }
    let t1 = 0.5 - x1 * x1 - y1 * y1;
    if (t1 >= 0) {
        t1 *= t1;
        n1 = t1 * t1 * grad(hash(i + i1 + (j + j1) * 57), x1, y1);
    }
    let t2 = 0.5 - x2 * x2 - y2 * y2;
    if (t2 >= 0) {
        t2 *= t2;
        n2 = t2 * t2 * grad(hash(i + 1 + (j + 1) * 57), x2, y2);
    }
    return 70 * (n0 + n1 + n2);
}
function BigMountain({ position, scale, seed, color = "#6B5344", hasCollider = true }) {
    _s();
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "BigMountain.useMemo[geometry]": ()=>{
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConeGeometry"](1, 1, 8, 4);
            const posAttr = geo.attributes.position;
            const arr = posAttr.array;
            for(let i = 0; i < arr.length; i += 3){
                if (arr[i + 1] < 0.45) {
                    const noise = simplex2D(arr[i] * 2 + seed, arr[i + 2] * 2 + seed) * 0.25;
                    arr[i] += noise;
                    arr[i + 2] += noise;
                }
            }
            geo.translate(0, 0.5, 0);
            geo.computeVertexNormals();
            return geo;
        }
    }["BigMountain.useMemo[geometry]"], [
        seed
    ]);
    if (!hasCollider) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
            position: position,
            scale: scale,
            geometry: geometry,
            castShadow: true,
            receiveShadow: true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                color: color,
                roughness: 0.95,
                flatShading: true
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 70,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
            lineNumber: 69,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["RigidBody"], {
        type: "fixed",
        position: position,
        colliders: false,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ConeCollider"], {
                args: [
                    scale[1] * 0.5,
                    scale[0] * 0.4
                ],
                position: [
                    0,
                    scale[1] * 0.5,
                    0
                ]
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                geometry: geometry,
                scale: scale,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: color,
                    roughness: 0.95,
                    flatShading: true
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                    lineNumber: 79,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 76,
        columnNumber: 5
    }, this);
}
_s(BigMountain, "02hlve5eMynmluEywvGvnlLCucU=");
_c = BigMountain;
function Mesa({ position, scale, seed, hasCollider = true }) {
    _s1();
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Mesa.useMemo[geometry]": ()=>{
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CylinderGeometry"](0.7, 1, 1, 6, 2);
            const posAttr = geo.attributes.position;
            const arr = posAttr.array;
            for(let i = 0; i < arr.length; i += 3){
                const noise = simplex2D(arr[i] * 3 + seed, arr[i + 2] * 3 + seed) * 0.15;
                arr[i] += noise;
                arr[i + 2] += noise;
            }
            geo.translate(0, 0.5, 0);
            geo.computeVertexNormals();
            return geo;
        }
    }["Mesa.useMemo[geometry]"], [
        seed
    ]);
    if (!hasCollider) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
            position: position,
            scale: scale,
            geometry: geometry,
            castShadow: true,
            receiveShadow: true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                color: "#A0522D",
                roughness: 0.9,
                flatShading: true
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 103,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
            lineNumber: 102,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["RigidBody"], {
        type: "fixed",
        position: position,
        colliders: false,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["CylinderCollider"], {
                args: [
                    scale[1] * 0.5,
                    scale[0] * 0.4
                ],
                position: [
                    0,
                    scale[1] * 0.5,
                    0
                ]
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 110,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                geometry: geometry,
                scale: scale,
                castShadow: true,
                receiveShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#A0522D",
                    roughness: 0.9,
                    flatShading: true
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                    lineNumber: 112,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 111,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 109,
        columnNumber: 5
    }, this);
}
_s1(Mesa, "02hlve5eMynmluEywvGvnlLCucU=");
_c1 = Mesa;
function RockSpire({ position, scale, seed, hasCollider = true }) {
    _s2();
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "RockSpire.useMemo[geometry]": ()=>{
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ConeGeometry"](0.3, 1, 5, 2);
            const posAttr = geo.attributes.position;
            const arr = posAttr.array;
            for(let i = 0; i < arr.length; i += 3){
                const noise = simplex2D(arr[i] * 5 + seed, arr[i + 2] * 5 + seed) * 0.1;
                arr[i] += noise;
                arr[i + 2] += noise;
            }
            geo.translate(0, 0.5, 0);
            geo.computeVertexNormals();
            return geo;
        }
    }["RockSpire.useMemo[geometry]"], [
        seed
    ]);
    const meshScale = [
        scale,
        scale * 2,
        scale
    ];
    if (!hasCollider) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
            position: position,
            scale: meshScale,
            geometry: geometry,
            castShadow: true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                color: "#8B6914",
                roughness: 0.95,
                flatShading: true
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 145,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
            lineNumber: 144,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["RigidBody"], {
        type: "fixed",
        position: position,
        colliders: false,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["ConeCollider"], {
                args: [
                    scale * 1.0,
                    scale * 0.25
                ],
                position: [
                    0,
                    scale * 1.0,
                    0
                ]
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 152,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                geometry: geometry,
                scale: meshScale,
                castShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#8B6914",
                    roughness: 0.95,
                    flatShading: true
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                    lineNumber: 154,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 153,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 151,
        columnNumber: 5
    }, this);
}
_s2(RockSpire, "02hlve5eMynmluEywvGvnlLCucU=");
_c2 = RockSpire;
function Boulder({ position, scale, seed, hasCollider = true }) {
    _s3();
    const geometry = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "Boulder.useMemo[geometry]": ()=>{
            const geo = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$three$40$0$2e$182$2e$0$2f$node_modules$2f$three$2f$build$2f$three$2e$core$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DodecahedronGeometry"](1, 0);
            const posAttr = geo.attributes.position;
            const arr = posAttr.array;
            for(let i = 0; i < arr.length; i += 3){
                const noise = simplex2D(arr[i] * 2 + seed, arr[i + 2] * 2 + seed) * 0.25;
                arr[i] += noise;
                arr[i + 1] += noise * 0.5;
                arr[i + 2] += noise;
            }
            geo.computeVertexNormals();
            return geo;
        }
    }["Boulder.useMemo[geometry]"], [
        seed
    ]);
    const colliderSize = scale * 1.2;
    if (!hasCollider) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
            position: position,
            scale: scale,
            geometry: geometry,
            castShadow: true,
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                color: "#7A6A4F",
                roughness: 0.95,
                flatShading: true
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 180,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
            lineNumber: 179,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["RigidBody"], {
        type: "fixed",
        position: position,
        colliders: false,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["CuboidCollider"], {
                args: [
                    colliderSize,
                    colliderSize,
                    colliderSize
                ],
                position: [
                    0,
                    colliderSize * 0.5,
                    0
                ]
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 187,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("mesh", {
                geometry: geometry,
                scale: scale,
                castShadow: true,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("meshStandardMaterial", {
                    color: "#7A6A4F",
                    roughness: 0.95,
                    flatShading: true
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                    lineNumber: 189,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 188,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 186,
        columnNumber: 5
    }, this);
}
_s3(Boulder, "02hlve5eMynmluEywvGvnlLCucU=");
_c3 = Boulder;
function DistantMountainRange() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    -800,
                    0,
                    -1200
                ],
                scale: [
                    200,
                    300,
                    200
                ],
                seed: 1,
                color: "#6B5344",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 198,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    -400,
                    0,
                    -1400
                ],
                scale: [
                    250,
                    400,
                    250
                ],
                seed: 2,
                color: "#5D4A3C",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 199,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    0,
                    0,
                    -1500
                ],
                scale: [
                    300,
                    500,
                    300
                ],
                seed: 3,
                color: "#4A3C30",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 200,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    450,
                    0,
                    -1350
                ],
                scale: [
                    220,
                    380,
                    220
                ],
                seed: 4,
                color: "#5D4A3C",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 201,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    850,
                    0,
                    -1100
                ],
                scale: [
                    180,
                    280,
                    180
                ],
                seed: 5,
                color: "#6B5344",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 202,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    -1200,
                    0,
                    -600
                ],
                scale: [
                    180,
                    250,
                    180
                ],
                seed: 6,
                color: "#6B5344",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    -1300,
                    0,
                    -200
                ],
                scale: [
                    220,
                    320,
                    220
                ],
                seed: 7,
                color: "#5D4A3C",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 205,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    -1250,
                    0,
                    300
                ],
                scale: [
                    200,
                    280,
                    200
                ],
                seed: 8,
                color: "#6B5344",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 206,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    1200,
                    0,
                    -500
                ],
                scale: [
                    190,
                    260,
                    190
                ],
                seed: 9,
                color: "#6B5344",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 208,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    1350,
                    0,
                    0
                ],
                scale: [
                    230,
                    340,
                    230
                ],
                seed: 10,
                color: "#5D4A3C",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 209,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    1250,
                    0,
                    500
                ],
                scale: [
                    170,
                    240,
                    170
                ],
                seed: 11,
                color: "#6B5344",
                hasCollider: false
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 210,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 197,
        columnNumber: 5
    }, this);
}
_c4 = DistantMountainRange;
function LandmarkFormations() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mesa, {
                position: [
                    0,
                    0,
                    -300
                ],
                scale: [
                    80,
                    80,
                    80
                ],
                seed: 100
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 218,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    -50,
                    0,
                    -260
                ],
                scale: 10,
                seed: 101
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    55,
                    0,
                    -270
                ],
                scale: 8,
                seed: 102
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 220,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    -250,
                    0,
                    150
                ],
                scale: 20,
                seed: 200
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 222,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    -235,
                    0,
                    160
                ],
                scale: 15,
                seed: 201
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 223,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    -260,
                    0,
                    142
                ],
                scale: 12,
                seed: 202
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 224,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    -225,
                    0,
                    145
                ],
                scale: 5,
                seed: 203
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 225,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mesa, {
                position: [
                    280,
                    0,
                    100
                ],
                scale: [
                    70,
                    70,
                    70
                ],
                seed: 300
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 227,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    230,
                    0,
                    130
                ],
                scale: 22,
                seed: 301
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 228,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    340,
                    0,
                    140
                ],
                scale: 9,
                seed: 302
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 229,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    500,
                    0,
                    -400
                ],
                scale: [
                    120,
                    180,
                    120
                ],
                seed: 350
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 231,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    -450,
                    0,
                    -350
                ],
                scale: [
                    100,
                    150,
                    100
                ],
                seed: 351
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 232,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    150,
                    0,
                    -500
                ],
                scale: 30,
                seed: 400
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 234,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    180,
                    0,
                    -490
                ],
                scale: 22,
                seed: 401
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 235,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    120,
                    0,
                    -480
                ],
                scale: 6,
                seed: 402
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 236,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mesa, {
                position: [
                    -180,
                    0,
                    -450
                ],
                scale: [
                    60,
                    60,
                    60
                ],
                seed: 500
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 238,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    -140,
                    0,
                    -470
                ],
                scale: 5,
                seed: 501
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    -230,
                    0,
                    -440
                ],
                scale: 7,
                seed: 502
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 240,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    -550,
                    0,
                    200
                ],
                scale: [
                    90,
                    140,
                    90
                ],
                seed: 550
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 242,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    400,
                    0,
                    -200
                ],
                scale: 28,
                seed: 600
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 244,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    380,
                    0,
                    -185
                ],
                scale: 18,
                seed: 601
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 245,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Mesa, {
                position: [
                    -350,
                    0,
                    -150
                ],
                scale: [
                    70,
                    70,
                    70
                ],
                seed: 700
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 247,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    -300,
                    0,
                    -160
                ],
                scale: 15,
                seed: 701
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(BigMountain, {
                position: [
                    600,
                    0,
                    300
                ],
                scale: [
                    110,
                    160,
                    110
                ],
                seed: 750
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 250,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    0,
                    0,
                    400
                ],
                scale: 35,
                seed: 800
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 252,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    30,
                    0,
                    420
                ],
                scale: 25,
                seed: 801
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 253,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(RockSpire, {
                position: [
                    -25,
                    0,
                    390
                ],
                scale: 18,
                seed: 802
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 254,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    50,
                    0,
                    375
                ],
                scale: 10,
                seed: 803
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 255,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: [
                    -45,
                    0,
                    430
                ],
                scale: 8,
                seed: 804
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 256,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 217,
        columnNumber: 5
    }, this);
}
_c5 = LandmarkFormations;
function ScatteredDebris() {
    _s4();
    const boulders = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "ScatteredDebris.useMemo[boulders]": ()=>{
            const positions = [
                [
                    -80,
                    0,
                    -100
                ],
                [
                    120,
                    0,
                    -80
                ],
                [
                    -60,
                    0,
                    50
                ],
                [
                    90,
                    0,
                    120
                ],
                [
                    -150,
                    0,
                    -200
                ],
                [
                    200,
                    0,
                    -150
                ],
                [
                    -100,
                    0,
                    200
                ],
                [
                    180,
                    0,
                    250
                ],
                [
                    50,
                    0,
                    -400
                ],
                [
                    -120,
                    0,
                    -350
                ],
                [
                    300,
                    0,
                    50
                ],
                [
                    -280,
                    0,
                    -50
                ]
            ];
            return positions.map({
                "ScatteredDebris.useMemo[boulders]": (pos, i)=>({
                        position: pos,
                        scale: 3 + Math.random() * 5,
                        seed: 900 + i
                    })
            }["ScatteredDebris.useMemo[boulders]"]);
        }
    }["ScatteredDebris.useMemo[boulders]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: boulders.map((b, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Boulder, {
                position: b.position,
                scale: b.scale,
                seed: b.seed
            }, i, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 274,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 272,
        columnNumber: 5
    }, this);
}
_s4(ScatteredDebris, "cS4SKI6o+3FsJOXGaQue9wd6lAA=");
_c6 = ScatteredDebris;
function DesertTerrain() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("group", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(DistantMountainRange, {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 283,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(LandmarkFormations, {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 284,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ScatteredDebris, {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
                lineNumber: 285,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/components/DesertTerrain.tsx",
        lineNumber: 282,
        columnNumber: 5
    }, this);
}
_c7 = DesertTerrain;
var _c, _c1, _c2, _c3, _c4, _c5, _c6, _c7;
__turbopack_context__.k.register(_c, "BigMountain");
__turbopack_context__.k.register(_c1, "Mesa");
__turbopack_context__.k.register(_c2, "RockSpire");
__turbopack_context__.k.register(_c3, "Boulder");
__turbopack_context__.k.register(_c4, "DistantMountainRange");
__turbopack_context__.k.register(_c5, "LandmarkFormations");
__turbopack_context__.k.register(_c6, "ScatteredDebris");
__turbopack_context__.k.register(_c7, "DesertTerrain");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/ui/HeatMeter.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "HeatMeter",
    ()=>HeatMeter
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/zustand@5.0.10_@types+react@19.2.9_react@19.2.3_use-sync-external-store@1.6.0_react@19.2.3_/node_modules/zustand/esm/react/shallow.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/stores/gameStore.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function HeatMeter() {
    _s();
    const speedRatio = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])({
        "HeatMeter.useGameStore[speedRatio]": (state)=>state.speedRatio
    }["HeatMeter.useGameStore[speedRatio]"]);
    const { heat, heatState, isBoosting, playerState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$zustand$40$5$2e$0$2e$10_$40$types$2b$react$40$19$2e$2$2e$9_react$40$19$2e$2$2e$3_use$2d$sync$2d$external$2d$store$40$1$2e$6$2e$0_react$40$19$2e$2$2e$3_$2f$node_modules$2f$zustand$2f$esm$2f$react$2f$shallow$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useShallow"])({
        "HeatMeter.useGameStore.useShallow": (state)=>({
                heat: state.heat,
                heatState: state.heatState,
                isBoosting: state.isBoosting,
                playerState: state.playerState
            })
    }["HeatMeter.useGameStore.useShallow"]));
    const isDying = playerState === "dying";
    const speed = Math.round(speedRatio * 600);
    const heatPercent = heat / __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HEAT_TUNING"].maxHeat;
    const isOverheated = heatState === "overheated";
    const getHeatRingColor = ()=>{
        if (isOverheated) return "#ef4444";
        if (heatPercent > 0.8) return "#ef4444";
        if (heatPercent > 0.6) return "#f97316";
        if (heatPercent > 0.3) return "#eab308";
        return "#a855f7";
    };
    const heatRingColor = getHeatRingColor();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            isDying && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "fixed",
                    inset: 0,
                    background: "rgba(255, 0, 0, 0.3)",
                    pointerEvents: "none",
                    zIndex: 999
                }
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                lineNumber: 35,
                columnNumber: 9
            }, this),
            isOverheated && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "fixed",
                    inset: 0,
                    pointerEvents: "none",
                    zIndex: 998,
                    background: "radial-gradient(ellipse at center, transparent 40%, rgba(255, 0, 0, 0.4) 100%)",
                    animation: "vignetteWarning 0.2s infinite"
                }
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                lineNumber: 47,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: "fixed",
                    bottom: 24,
                    right: 24,
                    width: 130,
                    height: 130,
                    zIndex: 1000
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    viewBox: "0 0 130 130",
                    style: {
                        width: "100%",
                        height: "100%"
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "65",
                            cy: "65",
                            r: "58",
                            fill: "none",
                            stroke: "rgba(0, 40, 60, 0.8)",
                            strokeWidth: "8"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "65",
                            cy: "65",
                            r: "58",
                            fill: "none",
                            stroke: "#00d4ff",
                            strokeWidth: "8",
                            strokeDasharray: `${speedRatio * 364} 364`,
                            strokeLinecap: "round",
                            transform: "rotate(-90 65 65)",
                            style: {
                                filter: "drop-shadow(0 0 4px #00d4ff)",
                                transition: "stroke-dasharray 0.05s linear"
                            }
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 79,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "65",
                            cy: "65",
                            r: "48",
                            fill: "none",
                            stroke: "rgba(0, 30, 50, 0.6)",
                            strokeWidth: "6"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 95,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "65",
                            cy: "65",
                            r: "48",
                            fill: "none",
                            stroke: heatRingColor,
                            strokeWidth: "6",
                            strokeDasharray: `${heatPercent * 301} 301`,
                            strokeLinecap: "round",
                            transform: "rotate(-90 65 65)",
                            style: {
                                filter: `drop-shadow(0 0 ${isOverheated ? 8 : 4}px ${heatRingColor})`,
                                transition: "stroke-dasharray 0.05s linear",
                                animation: isOverheated ? "heatRingPulse 0.15s infinite" : "none"
                            }
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 104,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "65",
                            cy: "65",
                            r: "38",
                            fill: "rgba(0, 20, 40, 0.95)"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 121,
                            columnNumber: 11
                        }, this),
                        isOverheated ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "65",
                            y: "65",
                            textAnchor: "middle",
                            dominantBaseline: "middle",
                            fill: "#ef4444",
                            fontSize: "12",
                            fontFamily: "monospace",
                            fontWeight: "bold",
                            style: {
                                filter: "drop-shadow(0 0 4px #ef4444)",
                                animation: "textFlash 0.15s infinite"
                            },
                            children: "OVERHEAT"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 124,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                            x: "65",
                            y: "68",
                            textAnchor: "middle",
                            dominantBaseline: "middle",
                            fill: "#00d4ff",
                            fontSize: "28",
                            fontFamily: "monospace",
                            fontWeight: "bold",
                            style: {
                                filter: "drop-shadow(0 0 4px #00d4ff)"
                            },
                            children: speed
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 141,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: "65",
                            cy: "100",
                            r: "5",
                            fill: isBoosting ? "#22c55e" : "rgba(0, 60, 80, 0.6)",
                            style: {
                                filter: isBoosting ? "drop-shadow(0 0 6px #22c55e)" : "none",
                                transition: "fill 0.1s ease"
                            }
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                    lineNumber: 69,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                lineNumber: 59,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("style", {
                children: `
        @keyframes vignetteWarning {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        @keyframes heatRingPulse {
          0%, 100% { 
            filter: drop-shadow(0 0 8px #ef4444); 
            stroke: #ef4444;
          }
          50% { 
            filter: drop-shadow(0 0 15px #ef4444); 
            stroke: #fca5a5;
          }
        }
        @keyframes textFlash {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/ui/HeatMeter.tsx",
                lineNumber: 169,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(HeatMeter, "TqcQ7Cj7pTCP+2a3VYP5JLeQ+Dc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$stores$2f$gameStore$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useGameStore"]
    ];
});
_c = HeatMeter;
var _c;
__turbopack_context__.k.register(_c, "HeatMeter");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/apps/web/src/game/Scene.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Controls",
    ()=>Controls,
    "default",
    ()=>Scene
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_react@19.2.3__react@19.2.3_three@0.182.0/node_modules/@react-three/fiber/dist/react-three-fiber.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+rapier@2.2.0_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3_6ebd647fe78f4470d86886578487e5d0/node_modules/@react-three/rapier/dist/react-three-rapier.esm.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$KeyboardControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+drei@10.7.7_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3__9537d893e8c929732167dca23c4231ae/node_modules/@react-three/drei/web/KeyboardControls.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Sky$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+drei@10.7.7_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3__9537d893e8c929732167dca23c4231ae/node_modules/@react-three/drei/core/Sky.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Stats$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@react-three+drei@10.7.7_@react-three+fiber@9.5.0_@types+react@19.2.9_react-dom@19.2.3__9537d893e8c929732167dca23c4231ae/node_modules/@react-three/drei/core/Stats.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.1.5_@babel+core@7.28.6_react-dom@19.2.3_react@19.2.3__react@19.2.3/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$PodracerController$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/PodracerController.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$PlayerFollowLight$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/PlayerFollowLight.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$InfiniteGround$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/InfiniteGround.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$SpeedEffects$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/SpeedEffects.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$SpeedLines$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/SpeedLines.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$audio$2f$AudioListenerSync$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/audio/AudioListenerSync.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$audio$2f$SpatialEngineAudio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/audio/SpatialEngineAudio.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$DesertTerrain$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/components/DesertTerrain.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$ui$2f$HeatMeter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/game/ui/HeatMeter.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
var Controls = /*#__PURE__*/ function(Controls) {
    Controls["forward"] = "forward";
    Controls["back"] = "back";
    Controls["left"] = "left";
    Controls["right"] = "right";
    Controls["boost"] = "boost";
    return Controls;
}({});
const keyMap = [
    {
        name: "forward",
        keys: [
            "ArrowUp",
            "KeyW"
        ]
    },
    {
        name: "back",
        keys: [
            "ArrowDown",
            "KeyS"
        ]
    },
    {
        name: "left",
        keys: [
            "ArrowLeft",
            "KeyA"
        ]
    },
    {
        name: "right",
        keys: [
            "ArrowRight",
            "KeyD"
        ]
    },
    {
        name: "boost",
        keys: [
            "ShiftLeft",
            "ShiftRight"
        ]
    }
];
const CANVAS_STYLE = {
    width: "100vw",
    height: "100vh"
};
function GameWorld() {
    _s();
    const playerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const engineGroupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Sky$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Sky"], {
                distance: 5000,
                sunPosition: [
                    100,
                    100,
                    100
                ],
                turbidity: 8,
                rayleigh: 2
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ambientLight", {
                intensity: 0.3
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$PlayerFollowLight$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PlayerFollowLight"], {
                playerRef: playerRef
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                fallback: null,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$rapier$40$2$2e$2$2e$0_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_6ebd647fe78f4470d86886578487e5d0$2f$node_modules$2f40$react$2d$three$2f$rapier$2f$dist$2f$react$2d$three$2d$rapier$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Physics"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$InfiniteGround$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["InfiniteGround"], {
                            playerRef: playerRef
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/Scene.tsx",
                            lineNumber: 49,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$PodracerController$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            physicsRef: playerRef,
                            engineGroupRef: engineGroupRef
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/game/Scene.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$DesertTerrain$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DesertTerrain"], {}, void 0, false, {
                            fileName: "[project]/apps/web/src/game/Scene.tsx",
                            lineNumber: 51,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/game/Scene.tsx",
                    lineNumber: 48,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$SpeedEffects$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpeedEffects"], {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$components$2f$SpeedLines$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpeedLines"], {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$audio$2f$AudioListenerSync$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AudioListenerSync"], {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$audio$2f$SpatialEngineAudio$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["SpatialEngineAudio"], {
                engineGroupRef: engineGroupRef
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 57,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$core$2f$Stats$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Stats"], {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 58,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(GameWorld, "LUzuYoCpP5X1ZNKmtCiMFB1sxLM=");
_c = GameWorld;
function Scene() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$drei$40$10$2e$7$2e$7_$40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_$5f$9537d893e8c929732167dca23c4231ae$2f$node_modules$2f40$react$2d$three$2f$drei$2f$web$2f$KeyboardControls$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["KeyboardControls"], {
        map: keyMap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$react$2d$three$2b$fiber$40$9$2e$5$2e$0_$40$types$2b$react$40$19$2e$2$2e$9_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3_three$40$0$2e$182$2e$0$2f$node_modules$2f40$react$2d$three$2f$fiber$2f$dist$2f$react$2d$three$2d$fiber$2e$esm$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["Canvas"], {
                shadows: true,
                camera: {
                    position: [
                        0,
                        10,
                        20
                    ],
                    fov: 60,
                    near: 0.1,
                    far: 10000
                },
                style: CANVAS_STYLE,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(GameWorld, {}, void 0, false, {
                    fileName: "[project]/apps/web/src/game/Scene.tsx",
                    lineNumber: 71,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$1$2e$5_$40$babel$2b$core$40$7$2e$28$2e$6_react$2d$dom$40$19$2e$2$2e$3_react$40$19$2e$2$2e$3_$5f$react$40$19$2e$2$2e$3$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$game$2f$ui$2f$HeatMeter$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["HeatMeter"], {}, void 0, false, {
                fileName: "[project]/apps/web/src/game/Scene.tsx",
                lineNumber: 73,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/game/Scene.tsx",
        lineNumber: 65,
        columnNumber: 5
    }, this);
}
_c1 = Scene;
var _c, _c1;
__turbopack_context__.k.register(_c, "GameWorld");
__turbopack_context__.k.register(_c1, "Scene");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=apps_web_src_game_415ac1d4._.js.map
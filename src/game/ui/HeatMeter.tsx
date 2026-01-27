"use client";

import { useShallow } from "zustand/react/shallow";
import { useSpeedStore } from "../stores/speedStore";
import { useEngineStore, HEAT_TUNING } from "../stores/engineStore";

export function HeatMeter() {
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const { heat, heatState, isBoosting, playerState } = useEngineStore(
    useShallow((state) => ({
      heat: state.heat,
      heatState: state.heatState,
      isBoosting: state.isBoosting,
      playerState: state.playerState,
    }))
  );
  const isDying = playerState === "dying";

  const speed = Math.round(speedRatio * 600);
  const heatPercent = heat / HEAT_TUNING.maxHeat;
  const isOverheated = heatState === "overheated";

  const getHeatRingColor = () => {
    if (isOverheated) return "#ef4444";
    if (heatPercent > 0.8) return "#ef4444";
    if (heatPercent > 0.6) return "#f97316";
    if (heatPercent > 0.3) return "#eab308";
    return "#a855f7";
  };

  const heatRingColor = getHeatRingColor();

  return (
    <>
      {isDying && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(255, 0, 0, 0.3)",
            pointerEvents: "none",
            zIndex: 999,
          }}
        />
      )}

      {isOverheated && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            zIndex: 998,
            background: "radial-gradient(ellipse at center, transparent 40%, rgba(255, 0, 0, 0.4) 100%)",
            animation: "vignetteWarning 0.2s infinite",
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 130,
          height: 130,
          zIndex: 1000,
        }}
      >
        <svg viewBox="0 0 130 130" style={{ width: "100%", height: "100%" }}>
          <circle
            cx="65"
            cy="65"
            r="58"
            fill="none"
            stroke="rgba(0, 40, 60, 0.8)"
            strokeWidth="8"
          />

          <circle
            cx="65"
            cy="65"
            r="58"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="8"
            strokeDasharray={`${speedRatio * 364} 364`}
            strokeLinecap="round"
            transform="rotate(-90 65 65)"
            style={{
              filter: "drop-shadow(0 0 4px #00d4ff)",
              transition: "stroke-dasharray 0.05s linear",
            }}
          />

          <circle
            cx="65"
            cy="65"
            r="48"
            fill="none"
            stroke="rgba(0, 30, 50, 0.6)"
            strokeWidth="6"
          />

          <circle
            cx="65"
            cy="65"
            r="48"
            fill="none"
            stroke={heatRingColor}
            strokeWidth="6"
            strokeDasharray={`${heatPercent * 301} 301`}
            strokeLinecap="round"
            transform="rotate(-90 65 65)"
            style={{
              filter: `drop-shadow(0 0 ${isOverheated ? 8 : 4}px ${heatRingColor})`,
              transition: "stroke-dasharray 0.05s linear",
              animation: isOverheated ? "heatRingPulse 0.15s infinite" : "none",
            }}
          />

          <circle cx="65" cy="65" r="38" fill="rgba(0, 20, 40, 0.95)" />

          {isOverheated ? (
            <text
              x="65"
              y="65"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#ef4444"
              fontSize="12"
              fontFamily="monospace"
              fontWeight="bold"
              style={{ 
                filter: "drop-shadow(0 0 4px #ef4444)",
                animation: "textFlash 0.15s infinite",
              }}
            >
              OVERHEAT
            </text>
          ) : (
            <text
              x="65"
              y="68"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#00d4ff"
              fontSize="28"
              fontFamily="monospace"
              fontWeight="bold"
              style={{ filter: "drop-shadow(0 0 4px #00d4ff)" }}
            >
              {speed}
            </text>
          )}

          <circle
            cx="65"
            cy="100"
            r="5"
            fill={isBoosting ? "#22c55e" : "rgba(0, 60, 80, 0.6)"}
            style={{
              filter: isBoosting ? "drop-shadow(0 0 6px #22c55e)" : "none",
              transition: "fill 0.1s ease",
            }}
          />
        </svg>
      </div>

      <style>{`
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
      `}</style>
    </>
  );
}

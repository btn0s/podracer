"use client";

import { useSpeedStore } from "../stores/speedStore";
import { useBoostStore, BOOST_TUNING } from "../stores/boostStore";

export function HeatMeter() {
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const { heat, isBoosting, isBlownOut } = useBoostStore();

  const speed = Math.round(speedRatio * 600);
  const heatPercent = heat / 100;

  const getEngineColor = (engineHeat: number) => {
    if (isBlownOut) return "#ef4444";
    if (engineHeat >= BOOST_TUNING.criticalHeatThreshold) return "#ef4444";
    if (engineHeat >= BOOST_TUNING.dangerHeatThreshold) return "#f97316";
    if (engineHeat >= BOOST_TUNING.warningHeatThreshold) return "#eab308";
    return "#22c55e";
  };

  const engineColor = getEngineColor(heat);
  const engineHeight = isBlownOut ? 0 : Math.max(5, 100 - heat);

  return (
    <>
      {isBlownOut && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(255, 0, 0, 0.25)",
            pointerEvents: "none",
            zIndex: 999,
          }}
        />
      )}

      <div
        style={{
          position: "fixed",
          bottom: 24,
          left: 24,
          display: "flex",
          gap: 8,
          zIndex: 1000,
        }}
      >
        {[0, 1].map((i) => (
          <div
            key={i}
            style={{
              width: 28,
              height: 90,
              background: "rgba(0, 40, 60, 0.8)",
              border: "2px solid rgba(0, 180, 220, 0.6)",
              borderRadius: 4,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              overflow: "hidden",
              boxShadow: "0 0 10px rgba(0, 180, 220, 0.3)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${engineHeight}%`,
                background: engineColor,
                boxShadow: `0 0 8px ${engineColor}`,
                transition: "height 0.1s ease-out, background 0.15s ease",
              }}
            />
          </div>
        ))}
      </div>

      <div
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          width: 120,
          height: 120,
          zIndex: 1000,
        }}
      >
        <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%" }}>
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="rgba(0, 40, 60, 0.8)"
            strokeWidth="10"
          />

          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#00d4ff"
            strokeWidth="10"
            strokeDasharray={`${speedRatio * 339} 339`}
            strokeDashoffset="0"
            transform="rotate(-90 60 60)"
            style={{
              filter: "drop-shadow(0 0 4px #00d4ff)",
              transition: "stroke-dasharray 0.05s linear",
            }}
          />

          {(isBoosting || heatPercent > 0) && (
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke={isBoosting ? "#d946ef" : "#a855f7"}
              strokeWidth="6"
              strokeDasharray={`${heatPercent * 276} 276`}
              strokeDashoffset="0"
              transform="rotate(-90 60 60)"
              style={{
                filter: `drop-shadow(0 0 6px ${isBoosting ? "#d946ef" : "#a855f7"})`,
                transition: "stroke-dasharray 0.05s linear",
              }}
            />
          )}

          <circle cx="60" cy="60" r="36" fill="rgba(0, 20, 40, 0.9)" />

          <text
            x="60"
            y="65"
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

          <circle
            cx="60"
            cy="95"
            r="6"
            fill={isBoosting ? "#22c55e" : "rgba(0, 60, 80, 0.8)"}
            stroke="rgba(0, 180, 220, 0.6)"
            strokeWidth="1.5"
            style={{
              filter: isBoosting ? "drop-shadow(0 0 6px #22c55e)" : "none",
              transition: "fill 0.1s ease",
            }}
          />
        </svg>
      </div>

      {heat >= BOOST_TUNING.criticalHeatThreshold && !isBlownOut && (
        <style>{`
          @keyframes warningPulse {
            0%, 100% { opacity: 0; }
            50% { opacity: 0.15; }
          }
        `}</style>
      )}
      {heat >= BOOST_TUNING.criticalHeatThreshold && !isBlownOut && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "red",
            pointerEvents: "none",
            zIndex: 998,
            animation: "warningPulse 0.2s infinite",
          }}
        />
      )}
    </>
  );
}

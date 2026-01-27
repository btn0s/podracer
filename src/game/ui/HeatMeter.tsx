"use client";

import { useSpeedStore } from "../stores/speedStore";
import { useEngineStore, ENGINE_TUNING } from "../stores/engineStore";

export function HeatMeter() {
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const { engines, isBoosting, isDying } = useEngineStore();

  const speed = Math.round(speedRatio * 600);
  const lowestHealth = Math.min(engines.left.health, engines.right.health);
  const avgHealth = (engines.left.health + engines.right.health) / 2;
  const heatPercent = 1 - avgHealth / 100;

  const getEngineColor = (health: number, isDestroyed: boolean) => {
    if (isDestroyed) return "#1f2937";
    if (health <= ENGINE_TUNING.criticalHealthThreshold) return "#ef4444";
    if (health <= ENGINE_TUNING.dangerHealthThreshold) return "#f97316";
    if (health <= ENGINE_TUNING.warningHealthThreshold) return "#eab308";
    return "#22c55e";
  };

  const leftColor = getEngineColor(engines.left.health, engines.left.isDestroyed);
  const rightColor = getEngineColor(engines.right.health, engines.right.isDestroyed);
  const leftHeight = engines.left.isDestroyed ? 0 : engines.left.health;
  const rightHeight = engines.right.isDestroyed ? 0 : engines.right.health;

  const isCritical = lowestHealth <= ENGINE_TUNING.criticalHealthThreshold && !isDying;

  return (
    <>
      {isDying && (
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
        {[
          { health: leftHeight, color: leftColor, destroyed: engines.left.isDestroyed },
          { health: rightHeight, color: rightColor, destroyed: engines.right.isDestroyed },
        ].map((engine, i) => (
          <div
            key={i}
            style={{
              width: 28,
              height: 90,
              background: "rgba(0, 40, 60, 0.8)",
              border: `2px solid ${engine.destroyed ? "rgba(100, 100, 100, 0.4)" : "rgba(0, 180, 220, 0.6)"}`,
              borderRadius: 4,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              overflow: "hidden",
              boxShadow: engine.destroyed ? "none" : "0 0 10px rgba(0, 180, 220, 0.3)",
            }}
          >
            <div
              style={{
                width: "100%",
                height: `${engine.health}%`,
                background: engine.color,
                boxShadow: engine.destroyed ? "none" : `0 0 8px ${engine.color}`,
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

      {isCritical && (
        <style>{`
          @keyframes warningPulse {
            0%, 100% { opacity: 0; }
            50% { opacity: 0.15; }
          }
        `}</style>
      )}
      {isCritical && (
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

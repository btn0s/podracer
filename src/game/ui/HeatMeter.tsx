"use client";

import { useSpeedStore } from "../stores/speedStore";
import { useEngineStore, ENGINE_TUNING, HEAT_TUNING } from "../stores/engineStore";

export function HeatMeter() {
  const speedRatio = useSpeedStore((state) => state.speedRatio);
  const { heat, engines, isBoosting, isOverheated, isDying } = useEngineStore();

  const speed = Math.round(speedRatio * 600);
  const lowestHealth = Math.min(engines.left.health, engines.right.health);
  const heatPercent = heat / HEAT_TUNING.maxHeat;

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

  const getHeatColor = () => {
    if (isOverheated) return "#ef4444";
    if (heatPercent >= HEAT_TUNING.criticalThreshold / 100) return "#ef4444";
    if (heatPercent >= HEAT_TUNING.dangerThreshold / 100) return "#f97316";
    if (heatPercent >= HEAT_TUNING.warningThreshold / 100) return "#eab308";
    return "#a855f7";
  };

  const heatColor = getHeatColor();
  const isHeatWarning = heatPercent >= HEAT_TUNING.warningThreshold / 100;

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
          alignItems: "flex-end",
          gap: 6,
          zIndex: 1000,
        }}
      >
        {[
          { health: leftHeight, color: leftColor, destroyed: engines.left.isDestroyed, label: "L" },
          "heat",
          { health: rightHeight, color: rightColor, destroyed: engines.right.isDestroyed, label: "R" },
        ].map((item, i) => {
          if (item === "heat") {
            return (
              <div
                key="heat"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <div
                  style={{
                    width: 16,
                    height: 90,
                    background: "rgba(0, 20, 40, 0.9)",
                    border: `2px solid ${isOverheated ? "#ef4444" : isHeatWarning ? heatColor : "rgba(168, 85, 247, 0.5)"}`,
                    borderRadius: 8,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    overflow: "hidden",
                    boxShadow: isOverheated 
                      ? "0 0 15px rgba(239, 68, 68, 0.6)" 
                      : isHeatWarning 
                        ? `0 0 10px ${heatColor}40`
                        : "0 0 8px rgba(168, 85, 247, 0.2)",
                    animation: isOverheated ? "heatBarPulse 0.15s infinite" : "none",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: `${heatPercent * 100}%`,
                      background: `linear-gradient(to top, ${heatColor}, ${heatColor}cc)`,
                      boxShadow: `0 0 ${isHeatWarning ? 12 : 6}px ${heatColor}`,
                      transition: "height 0.05s linear",
                    }}
                  />
                  {isOverheated && (
                    <div
                      style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        transform: "translate(-50%, -50%)",
                        fontSize: 12,
                        fontWeight: "bold",
                        color: "#ef4444",
                        textShadow: "0 0 6px #ef4444",
                        animation: "warningFlash 0.15s infinite",
                      }}
                    >
                      !
                    </div>
                  )}
                </div>
                <span
                  style={{
                    fontSize: 8,
                    fontFamily: "monospace",
                    color: isOverheated ? "#ef4444" : isHeatWarning ? heatColor : "rgba(168, 85, 247, 0.7)",
                    fontWeight: "bold",
                    textShadow: isHeatWarning ? `0 0 4px ${heatColor}` : "none",
                    letterSpacing: -0.5,
                  }}
                >
                  HOT
                </span>
              </div>
            );
          }

          const engine = item as { health: number; color: string; destroyed: boolean; label: string };
          const isOverheating = isOverheated && !engine.destroyed;
          const glowColor = isOverheating ? "#ef4444" : engine.color;
          const glowIntensity = isOverheating ? "0 0 20px #ef4444, 0 0 40px #ef4444" : `0 0 8px ${engine.color}`;
          
          return (
            <div
              key={i}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 90,
                  background: "rgba(0, 40, 60, 0.8)",
                  border: `2px solid ${engine.destroyed ? "rgba(100, 100, 100, 0.4)" : isOverheating ? "#ef4444" : "rgba(0, 180, 220, 0.6)"}`,
                  borderRadius: 4,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  overflow: "hidden",
                  boxShadow: engine.destroyed ? "none" : isOverheating ? "0 0 15px rgba(239, 68, 68, 0.6)" : "0 0 10px rgba(0, 180, 220, 0.3)",
                  animation: isOverheating ? "engineOverheatPulse 0.15s infinite" : "none",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: `${engine.health}%`,
                    background: isOverheating ? "#ef4444" : engine.color,
                    boxShadow: engine.destroyed ? "none" : glowIntensity,
                    transition: "height 0.1s ease-out, background 0.15s ease",
                  }}
                />
                {isOverheating && (
                  <div
                    style={{
                      position: "absolute",
                      top: 4,
                      left: "50%",
                      transform: "translateX(-50%)",
                      fontSize: 10,
                      fontWeight: "bold",
                      color: "#ef4444",
                      textShadow: "0 0 4px #ef4444",
                      animation: "warningFlash 0.2s infinite",
                    }}
                  >
                    !
                  </div>
                )}
              </div>
              <span
                style={{
                  fontSize: 10,
                  fontFamily: "monospace",
                  color: engine.destroyed ? "rgba(100, 100, 100, 0.6)" : isOverheating ? "#ef4444" : "rgba(0, 180, 220, 0.8)",
                  fontWeight: "bold",
                  textShadow: isOverheating ? "0 0 4px #ef4444" : "none",
                }}
              >
                {engine.label}
              </span>
            </div>
          );
        })}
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

          {(isBoosting || heatPercent > 0 || isOverheated) && (
            <circle
              cx="60"
              cy="60"
              r="44"
              fill="none"
              stroke={isOverheated ? "#ef4444" : heatPercent > 0.8 ? "#f97316" : isBoosting ? "#d946ef" : "#a855f7"}
              strokeWidth="6"
              strokeDasharray={isOverheated ? "276 276" : `${heatPercent * 276} 276`}
              strokeDashoffset="0"
              transform="rotate(-90 60 60)"
              style={{
                filter: `drop-shadow(0 0 6px ${isOverheated ? "#ef4444" : heatPercent > 0.8 ? "#f97316" : isBoosting ? "#d946ef" : "#a855f7"})`,
                transition: "stroke-dasharray 0.05s linear",
                animation: isOverheated ? "overheatPulse 0.15s infinite" : "none",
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

      <style>{`
        @keyframes warningPulse {
          0%, 100% { opacity: 0; }
          50% { opacity: 0.15; }
        }
        @keyframes overheatPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes engineOverheatPulse {
          0%, 100% { border-color: #ef4444; box-shadow: 0 0 15px rgba(239, 68, 68, 0.6); }
          50% { border-color: #fca5a5; box-shadow: 0 0 25px rgba(239, 68, 68, 0.9); }
        }
        @keyframes warningFlash {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes heatBarPulse {
          0%, 100% { border-color: #ef4444; box-shadow: 0 0 15px rgba(239, 68, 68, 0.6); }
          50% { border-color: #fca5a5; box-shadow: 0 0 25px rgba(239, 68, 68, 0.9); }
        }
      `}</style>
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

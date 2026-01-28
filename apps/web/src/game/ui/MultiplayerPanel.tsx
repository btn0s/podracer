"use client";

import { useState } from "react";
import { useRoom } from "../network/useRoom";

const panelStyle: React.CSSProperties = {
  position: "fixed",
  top: 24,
  left: 24,
  background: "rgba(0, 20, 40, 0.9)",
  borderRadius: 8,
  padding: 16,
  minWidth: 200,
  zIndex: 1000,
  fontFamily: "monospace",
  color: "#00d4ff",
  border: "1px solid rgba(0, 100, 150, 0.5)",
};

const buttonStyle: React.CSSProperties = {
  background: "rgba(0, 100, 150, 0.5)",
  border: "1px solid #00d4ff",
  borderRadius: 4,
  color: "#00d4ff",
  padding: "8px 16px",
  cursor: "pointer",
  fontFamily: "monospace",
  fontSize: 14,
  transition: "background 0.2s",
};

const inputStyle: React.CSSProperties = {
  background: "rgba(0, 40, 60, 0.8)",
  border: "1px solid rgba(0, 100, 150, 0.5)",
  borderRadius: 4,
  color: "#00d4ff",
  padding: "8px 12px",
  fontFamily: "monospace",
  fontSize: 14,
  width: "100%",
  outline: "none",
};

export function MultiplayerPanel() {
  const { connectionState, roomId, remotePlayers, create, join, leave } = useRoom();
  const [joinCode, setJoinCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCreate = async () => {
    setIsLoading(true);
    try {
      await create();
    } finally {
      setIsLoading(false);
    }
  };

  const handleJoin = async () => {
    if (!joinCode.trim()) return;
    setIsLoading(true);
    try {
      await join(joinCode.trim());
    } finally {
      setIsLoading(false);
    }
  };

  const handleLeave = async () => {
    setIsLoading(true);
    try {
      await leave();
    } finally {
      setIsLoading(false);
    }
  };

  if (connectionState === "connected") {
    return (
      <div style={panelStyle}>
        <div style={{ marginBottom: 12, fontSize: 12, opacity: 0.7 }}>
          ROOM CODE
        </div>
        <div
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 16,
            letterSpacing: 2,
          }}
        >
          {roomId}
        </div>
        <div style={{ marginBottom: 16, fontSize: 12 }}>
          Players: {remotePlayers.size + 1}
        </div>
        <button
          style={{ ...buttonStyle, width: "100%", background: "rgba(150, 50, 50, 0.5)" }}
          onClick={handleLeave}
          disabled={isLoading}
        >
          {isLoading ? "..." : "Leave Room"}
        </button>
      </div>
    );
  }

  return (
    <div style={panelStyle}>
      <div style={{ marginBottom: 16, fontSize: 14, fontWeight: "bold" }}>
        MULTIPLAYER
      </div>

      <button
        style={{ ...buttonStyle, width: "100%", marginBottom: 16 }}
        onClick={handleCreate}
        disabled={isLoading || connectionState === "connecting"}
      >
        {isLoading ? "Creating..." : "Create Room"}
      </button>

      <div style={{ marginBottom: 8, fontSize: 12, opacity: 0.7 }}>
        OR JOIN
      </div>

      <input
        type="text"
        placeholder="Room code..."
        value={joinCode}
        onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
        style={{ ...inputStyle, marginBottom: 8 }}
        onKeyDown={(e) => e.key === "Enter" && handleJoin()}
      />

      <button
        style={{ ...buttonStyle, width: "100%" }}
        onClick={handleJoin}
        disabled={isLoading || connectionState === "connecting" || !joinCode.trim()}
      >
        {connectionState === "connecting" ? "Joining..." : "Join Room"}
      </button>
    </div>
  );
}

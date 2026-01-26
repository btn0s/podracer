"use client";

import { useEffect, useRef, useState } from "react";

interface InputState {
  forward: number;
  turn: number;
}

const GAMEPAD_DEADZONE = 0.15;

export const useInput = (): InputState => {
  const [input, setInput] = useState<InputState>({ forward: 0, turn: 0 });
  const keysPressed = useRef<Record<string, boolean>>({});
  const gamepadFrameId = useRef<number | null>(null);

  // Normalize value to -1..1 range
  const normalize = (value: number): number => {
    return Math.max(-1, Math.min(1, value));
  };

  // Apply deadzone to gamepad input
  const applyDeadzone = (value: number): number => {
    if (Math.abs(value) < GAMEPAD_DEADZONE) {
      return 0;
    }
    // Scale the value to remove the deadzone
    const sign = Math.sign(value);
    const absValue = Math.abs(value);
    return sign * ((absValue - GAMEPAD_DEADZONE) / (1 - GAMEPAD_DEADZONE));
  };

  // Calculate input from keyboard state
  const calculateKeyboardInput = (): InputState => {
    let forward = 0;
    let turn = 0;

    // Forward/backward
    if (keysPressed.current["w"] || keysPressed.current["arrowup"]) {
      forward += 1;
    }
    if (keysPressed.current["s"] || keysPressed.current["arrowdown"]) {
      forward -= 1;
    }

    // Turn left/right
    if (keysPressed.current["a"] || keysPressed.current["arrowleft"]) {
      turn -= 1;
    }
    if (keysPressed.current["d"] || keysPressed.current["arrowright"]) {
      turn += 1;
    }

    return {
      forward: normalize(forward),
      turn: normalize(turn),
    };
  };

  // Poll gamepad input
  const pollGamepad = (): InputState => {
    const gamepads = navigator.getGamepads?.();
    if (!gamepads || gamepads.length === 0) {
      return { forward: 0, turn: 0 };
    }

    // Use first connected gamepad
    const gamepad = gamepads[0];
    if (!gamepad || !gamepad.connected) {
      return { forward: 0, turn: 0 };
    }

    // Left stick: axes[0] = X (turn), axes[1] = Y (forward)
    // Y axis is inverted (negative = forward)
    const turn = applyDeadzone(gamepad.axes[0] || 0);
    const forward = applyDeadzone(-(gamepad.axes[1] || 0));

    return {
      forward: normalize(forward),
      turn: normalize(turn),
    };
  };

  // Update input state from both keyboard and gamepad
  const updateInput = () => {
    const keyboardInput = calculateKeyboardInput();
    const gamepadInput = pollGamepad();

    // Keyboard takes priority if pressed, otherwise use gamepad
    const forward =
      keyboardInput.forward !== 0 ? keyboardInput.forward : gamepadInput.forward;
    const turn =
      keyboardInput.turn !== 0 ? keyboardInput.turn : gamepadInput.turn;

    setInput({ forward, turn });

    // Continue polling
    gamepadFrameId.current = requestAnimationFrame(updateInput);
  };

  useEffect(() => {
    // Keyboard event handlers
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      keysPressed.current[key] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      keysPressed.current[key] = false;
    };

    // Gamepad connection handlers
    const handleGamepadConnect = (e: GamepadEvent) => {
      console.log("Gamepad connected:", e.gamepad.id);
    };

    const handleGamepadDisconnect = (e: GamepadEvent) => {
      console.log("Gamepad disconnected:", e.gamepad.id);
    };

    // Add event listeners
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("gamepadconnected", handleGamepadConnect);
    window.addEventListener("gamepaddisconnected", handleGamepadDisconnect);

    // Start polling gamepad
    gamepadFrameId.current = requestAnimationFrame(updateInput);

    // Cleanup
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("gamepadconnected", handleGamepadConnect);
      window.removeEventListener("gamepaddisconnected", handleGamepadDisconnect);

      if (gamepadFrameId.current !== null) {
        cancelAnimationFrame(gamepadFrameId.current);
      }
    };
  }, []);

  return input;
};

import { Room, Client } from "colyseus";
import { GameRoomState, Player } from "@podracer/shared";

export class GameRoom extends Room<GameRoomState> {
  maxClients = 8;

  onCreate(options: any) {
    this.setState(new GameRoomState());
    
    this.onMessage("movement", (client, data) => {
      const player = this.state.players.get(client.sessionId);
      if (!player) return;

      player.position.x = data.x;
      player.position.y = data.y;
      player.position.z = data.z;

      player.rotation.x = data.rotX;
      player.rotation.y = data.rotY;
      player.rotation.z = data.rotZ;
      player.rotation.w = data.rotW;

      player.heat = data.heat;
      player.speedRatio = data.speedRatio;
      player.isBoosting = data.isBoosting;
      player.playerState = data.playerState;
    });

    console.log(`Room ${this.roomId} created`);
  }

  onJoin(client: Client, options: any) {
    console.log(`Player ${client.sessionId} joined room ${this.roomId}`);

    const player = new Player();
    player.sessionId = client.sessionId;

    player.position.x = (Math.random() - 0.5) * 20;
    player.position.y = 3;
    player.position.z = (Math.random() - 0.5) * 20;

    player.rotation.w = 1;

    this.state.players.set(client.sessionId, player);
  }

  onLeave(client: Client, code?: number) {
    console.log(`Player ${client.sessionId} left room ${this.roomId}`);
    this.state.players.delete(client.sessionId);
  }

  onDispose() {
    console.log(`Room ${this.roomId} disposed`);
  }
}

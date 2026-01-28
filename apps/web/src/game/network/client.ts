import * as Colyseus from "colyseus.js";

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL || "ws://localhost:2567";

export const client = new Colyseus.Client(SERVER_URL);

export async function createRoom() {
  const room = await client.create("game");
  console.log(`Created room: ${room.roomId}`);
  return room;
}

export async function joinRoom(roomId: string) {
  const room = await client.joinById(roomId);
  console.log(`Joined room: ${room.roomId}`);
  return room;
}

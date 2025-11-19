// /lib/realtime/signalr.ts
"use client";
import * as signalR from "@microsoft/signalr";

type HubKey = string; // thường là hubUrl

const connections = new Map<HubKey, signalR.HubConnection>();

export function getHubConnection(hubUrl: string) {
  if (typeof window === "undefined") {
    // Tránh khởi tạo trên server
    throw new Error("SignalR must run on client.");
  }
  if (!connections.has(hubUrl)) {
    const conn = new signalR.HubConnectionBuilder()
      .withUrl(hubUrl)
      .withAutomaticReconnect([0, 2000, 10000, 30000])
      .configureLogging(signalR.LogLevel.Information)
      .build();
    connections.set(hubUrl, conn);
  }
  return connections.get(hubUrl)!;
}

export async function ensureStarted(conn: signalR.HubConnection) {
  if (conn.state === signalR.HubConnectionState.Disconnected) {
    await conn.start();
  }
}

export async function safeGetConnectionId(conn: signalR.HubConnection) {
  try {
    const id = await conn.invoke<string>("GetConnectionId");
    return id;
  } catch {
    // Một số version expose connectionId trực tiếp
    return (conn as any).connectionId ?? "";
  }
}

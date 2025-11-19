// /lib/signalrClient.ts
import * as signalR from "@microsoft/signalr";

let connection: signalR.HubConnection | null = null;

export function getConnection(hubUrl: string) {
  if (!connection) {
    connection = new signalR.HubConnectionBuilder()
      .withUrl(hubUrl)
      .withAutomaticReconnect([0, 2000, 10000, 30000]) // backoff
      .configureLogging(signalR.LogLevel.Information)
      .build();
  }
  return connection;
}
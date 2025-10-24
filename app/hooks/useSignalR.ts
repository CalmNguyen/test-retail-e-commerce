// "use client";

// import { useEffect, useState } from "react";
// import * as signalR from "@microsoft/signalr";
// import { BASE_URL } from "../lib/api";

// export default function useSignalR(hubUrl: string) {
//   const hostUrl = BASE_URL
//   const [connectionStatus, setConnectionStatus] = useState("disconnected");

//   useEffect(() => {
//     const connection = new signalR.HubConnectionBuilder()
//       .withUrl(hostUrl + hubUrl)
//       .withAutomaticReconnect()
//       .build();

//     connection
//       .start()
//       .then(() => setConnectionStatus("connected"))
//       .catch(() => setConnectionStatus("error"));

//     connection.onclose(() => setConnectionStatus("disconnected"));

//     return () => {
//       connection.stop();
//     };
//   }, [hubUrl]);

//   return { connectionStatus };
// }

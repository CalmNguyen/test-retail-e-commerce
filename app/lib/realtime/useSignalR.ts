// /lib/realtime/useSignalR.ts
"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import type { HubConnection, HubConnectionState } from "@microsoft/signalr";
import { ensureStarted, getHubConnection, safeGetConnectionId } from "./signalr";

export function useSignalR(hubUrl: string, options?: { autoStart?: boolean }) {
    const [connection, setConnection] = useState<HubConnection | null>(null);
    const [state, setState] = useState<HubConnectionState>("Disconnected" as any);
    const [connectionId, setConnectionId] = useState<string>("");

    // init singleton
    useEffect(() => {
        if (typeof window === "undefined") return;
        const conn = getHubConnection(hubUrl);
        setConnection(conn);
        setState(conn.state);
    }, [hubUrl]);

    const start = useCallback(async () => {
        if (!connection) return;
        await ensureStarted(connection);
        setState(connection.state);
        const id = await safeGetConnectionId(connection);
        setConnectionId(id);
    }, [connection]);

    const stop = useCallback(async () => {
        if (!connection) return;
        await connection.stop();
        setState(connection.state);
        setConnectionId("");
    }, [connection]);

    // autoStart
    useEffect(() => {
        if (!connection) return;
        if (options?.autoStart !== false) start();
    }, [connection, options?.autoStart, start]);

    // track lifecycle: reconnected/closed
    useEffect(() => {
        if (!connection) return;

        const onReconnected = async () => {
            setState(connection.state);
            const id = await safeGetConnectionId(connection);
            setConnectionId(id);
        };
        const onClose = () => {
            setState(connection.state);
            setConnectionId("");
        };
        const onStateChanged = () => setState(connection.state);

        connection.onreconnected(onReconnected);
        connection.onclose(onClose);
        // poll nhẹ state (SignalR ko có event statechange chính thức)
        const t = setInterval(onStateChanged, 500);

        return () => {
            connection.off("onreconnected", onReconnected);
            clearInterval(t);
        };
    }, [connection]);

    // tiện ích invoke/on/off
    const invoke = useCallback(
        async <T = unknown>(method: string, ...args: any[]) => {
            if (!connection) throw new Error("Connection not ready");
            await ensureStarted(connection);
            return (await connection.invoke(method, ...args)) as T;
        },
        [connection]
    );

    const on = useCallback(
        (eventName: string, handler: (...args: any[]) => void) => {
            if (!connection) return () => { };
            connection.off(eventName); // đảm bảo không trùng
            connection.on(eventName, handler);
            return () => connection.off(eventName, handler);
        },
        [connection]
    );

    return {
        connection,
        state,          // HubConnectionState
        connectionId,   // string
        start,
        stop,
        invoke,
        on,
        isConnected: state === ("Connected" as any),
    };
}

/** Hook đăng ký 1 event cụ thể, tự off khi unmount */
export function useHubEvent(
    onFn: (eventName: string, handler: (...args: any[]) => void) => (() => void) | void,
    eventName: string,
    handler: (...args: any[]) => void
) {
    const cleanupRef = useRef<(() => void) | void>(null);
    useEffect(() => {
        cleanupRef.current?.();
        cleanupRef.current = onFn(eventName, handler);
        return () => cleanupRef.current?.();
    }, [onFn, eventName, handler]);
}

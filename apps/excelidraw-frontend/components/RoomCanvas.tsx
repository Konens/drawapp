"use client";

import { WS_URL } from "@/config";
import { useEffect, useState } from "react";
import { Canvas } from "./Canvas";

export function RoomCanvas({roomId}: {roomId: string}) {
    const [socket, setSocket] = useState<WebSocket | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            setError("Not authenticated. Please sign in first.");
            return;
        }

        const ws = new WebSocket(`${WS_URL}?token=${token}`);
        let isClosed = false;

        ws.onopen = () => {
            if (isClosed) return;
            setSocket(ws);
            const data = JSON.stringify({
                type: "join_room",
                roomId
            });
            console.log(data);
            ws.send(data)
        }

        ws.onerror = () => {
            if (isClosed) return;
            setError("Failed to connect to WebSocket server.");
        }

        ws.onclose = () => {
            if (isClosed) return;
            setSocket(null);
        }

        return () => {
            isClosed = true;
            ws.close();
        }
    }, [roomId])
   
    if (error) {
        return <div className="w-screen h-screen flex justify-center items-center bg-gray-950">
            <div className="text-center">
                <p className="text-red-400 text-lg mb-4">{error}</p>
                <a href="/signin" className="text-blue-400 hover:text-blue-300 underline">
                    Go to Sign In
                </a>
            </div>
        </div>
    }

    if (!socket) {
        return <div className="w-screen h-screen flex justify-center items-center bg-gray-950">
            <div className="text-white text-lg flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                Connecting to server....
            </div>
        </div>
    }

    return <div>
        <Canvas roomId={roomId} socket={socket} />
    </div>
}
// client/src/components/MessageList.jsx
import React, { useEffect, useState } from "react";

function MessageList({ socket, roomId }) {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        // Reçoit un message en temps réel
        socket.on("receiveMessage", (message) => {
            setMessages((prev) => [...prev, message]);
        });

        // Nettoyage de l’écouteur pour éviter doublons
        return () => {
            socket.off("receiveMessage");
        };
    }, [socket]);

    return (
        <div className="flex flex-col gap-2 max-h-96 overflow-y-auto border p-3 rounded bg-gray-50">
            {messages.map((msg, index) => (
                <div key={index} className="p-2 bg-white rounded shadow">
                    <div className="text-sm font-bold">{msg.sender?.username || "Anonyme"}</div>
                    <div>{msg.text}</div>
                    <div className="text-xs text-gray-500">
                        {new Date(msg.createdAt).toLocaleTimeString()}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default MessageList;

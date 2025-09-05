import React, { useEffect, useState } from "react";
import io from "socket.io-client";
import MessageForm from "./MessageForm";

const socket = io("http://localhost:5000"); // l'URL de ton serveur backend

const ChatRoom = ({ roomId, userId }) => {
    const [messages, setMessages] = useState([]);

    useEffect(() => {
        socket.emit("joinRoom", roomId);

        socket.on("newMessage", (message) => {
            setMessages((prev) => [...prev, message]);
        });

        return () => {
            socket.emit("leaveRoom", roomId);
            socket.off("newMessage");
        };
    }, [roomId]);

    const sendMessage = (content) => {
        socket.emit("sendMessage", { content, senderId: userId, roomId });
    };

    return (
        <div className="chat-room">
            <div className="messages">
                {messages.map((msg) => (
                    <div key={msg._id} className="message">
                        <strong>{msg.sender}</strong> [{new Date(msg.createdAt).toLocaleTimeString()}]: {msg.content}
                    </div>
                ))}
            </div>
            <MessageForm sendMessage={sendMessage} />
        </div>
    );
};

export default ChatRoom;

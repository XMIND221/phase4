// client/src/components/ChatRoom.jsx
import { useEffect, useState } from "react";
import MessageForm from "./MessageForm";

export default function ChatRoom({ socket, roomId, userId }) {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Réception des messages
    socket.on("newMessage", (message) => {
      if (message.room === roomId) setMessages((prev) => [...prev, message]);
    });

    // Mise à jour des utilisateurs présents
    socket.on("roomUsers", (usersList) => {
      setUsers(usersList);
    });

    return () => {
      socket.off("newMessage");
      socket.off("roomUsers");
    };
  }, [socket, roomId]);

  return (
    <div className="flex flex-col h-full p-2 border rounded">
      <div className="mb-2">
        <h4>Utilisateurs présents:</h4>
        <ul>
          {users.map((u) => (
            <li key={u._id}>{u.username}</li>
          ))}
        </ul>
      </div>

      <div className="flex-1 overflow-y-auto mb-2">
        {messages.map((msg) => (
          <div key={msg._id}>
            <strong>{msg.sender?.username || "Inconnu"}</strong>: {msg.content}{" "}
            <small>{new Date(msg.createdAt).toLocaleTimeString()}</small>
          </div>
        ))}
      </div>

      <MessageForm socket={socket} roomId={roomId} userId={userId} />
    </div>
  );
}

// client/src/pages/ChatRoom.jsx
import React from "react";
import { io } from "socket.io-client";
import MessageForm from "../components/MessageForm";
import MessageList from "../components/MessageList";

// ⚠️ adapte l’URL selon ton backend (http://localhost:5000 par ex.)
const socket = io("http://localhost:5000");

function ChatRoom({ roomId, userId }) {
  return (
    <div className="max-w-lg mx-auto mt-10">
      <h2 className="text-xl font-bold mb-4">Salle de discussion</h2>
      <MessageList socket={socket} roomId={roomId} />
      <MessageForm socket={socket} roomId={roomId} userId={userId} />
    </div>
  );
}

export default ChatRoom;

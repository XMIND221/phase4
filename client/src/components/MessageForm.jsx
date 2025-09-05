// client/src/components/MessageForm.jsx
import React, { useState } from "react";

function MessageForm({ socket, roomId, userId }) {
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!text.trim()) return;

        // Envoi du message via socket
        socket.emit("sendMessage", {
            text,
            roomId,
            sender: userId,
        });

        setText("");
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 mt-2">
            <input
                type="text"
                className="flex-1 border rounded px-2 py-1"
                placeholder="Écrire un message..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button
                type="submit"
                className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
                Envoyer
            </button>
        </form>
    );
}

export default MessageForm;

import { useState } from "react";

export default function MessageForm({ socket, roomId, userId }) {
    const [message, setMessage] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!message.trim()) return;

        // Envoi du message au serveur
        socket.emit("sendMessage", {
            content: message,
            senderId: userId,
            roomId,
        });

        setMessage(""); // Reset input
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2">
            <input
                type="text"
                placeholder="Écrire un message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 p-2 border rounded"
            />
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                Envoyer
            </button>
        </form>
    );
}

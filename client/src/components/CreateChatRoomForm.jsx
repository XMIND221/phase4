import { useState } from "react";

export default function CreateChatRoomForm({ setRooms }) {
    const [roomName, setRoomName] = useState("");

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!roomName.trim()) return;

        const res = await fetch("http://localhost:5000/api/chatRooms", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: roomName }),
        });

        const newRoom = await res.json();
        setRooms((prev) => [...prev, newRoom]);
        setRoomName("");
    };

    return (
        <form onSubmit={handleCreate} className="flex gap-2 my-2">
            <input
                type="text"
                placeholder="Nom de la salle"
                value={roomName}
                onChange={(e) => setRoomName(e.target.value)}
                className="border p-1 rounded flex-1"
            />
            <button type="submit" className="bg-blue-500 text-white p-1 rounded">
                Créer
            </button>
        </form>
    );
}

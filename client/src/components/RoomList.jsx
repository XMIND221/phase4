import React from "react";

export default function RoomList({ rooms, socket, setCurrentRoom, currentRoom }) {
    const handleJoin = (roomId) => {
        if (currentRoom) {
            socket.emit("leaveRoom", currentRoom);
        }
        socket.emit("joinRoom", roomId);
        setCurrentRoom(roomId);
    };

    return (
        <div>
            <h2 className="text-lg font-bold mb-2">Salles de discussion</h2>
            {rooms.length === 0 && <p>Aucune salle disponible</p>}
            <ul>
                {rooms.map((room) => (
                    <li
                        key={room._id}
                        className={`cursor-pointer p-2 mb-1 rounded ${currentRoom === room._id ? "bg-blue-500 text-white" : "bg-gray-200"
                            }`}
                        onClick={() => handleJoin(room._id)}
                    >
                        {room.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}

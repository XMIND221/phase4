import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
    const [emailOrUsername, setEmailOrUsername] = useState("");
    const [password, setPassword] = useState("");
    const [msg, setMsg] = useState("");
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setMsg("");

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ emailOrUsername, password }),
            });

            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Erreur de connexion.");

            localStorage.setItem("token", data.token);
            setMsg("✅ Connecté !");
            navigate("/"); // redirection après login
        } catch (err) {
            setMsg("❌ " + err.message);
        }
    }

    return (
        <form onSubmit={handleSubmit} style={cardStyle}>
            <h2 style={titleStyle}>Connexion</h2>
            <label style={labelStyle}>Email ou Nom d’utilisateur</label>
            <input style={inputStyle} value={emailOrUsername} onChange={(e) => setEmailOrUsername(e.target.value)} placeholder="email@exemple.com ou pseudo" />
            <label style={labelStyle}>Mot de passe</label>
            <input style={inputStyle} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            <button style={buttonStyle}>Se connecter</button>
            {msg && <p style={{ marginTop: 10 }}>{msg}</p>}
        </form>
    );
}

const cardStyle = { padding: 20, border: "1px solid #eee", borderRadius: 14, boxShadow: "0 6px 16px rgba(0,0,0,.06)" };
const titleStyle = { marginTop: 0, marginBottom: 16, fontSize: 18 };
const labelStyle = { display: "block", marginTop: 12, marginBottom: 6, fontSize: 13, color: "#555" };
const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #ddd" };
const buttonStyle = { marginTop: 16, width: "100%", padding: "10px 12px", borderRadius: 12, border: "none", cursor: "pointer" };

"use client";

import { useState } from "react";

export default function Home() {
  const [nickname, setNickname] = useState("");
  const [comune, setComune] = useState("");

  return (
    <main style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #071b35, #123f67)",
      color: "white",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "25px",
      fontFamily: "Arial"
    }}>
      <h1 style={{ fontSize: "42px", marginBottom: "5px" }}>
        ISLAND LEAGUE
      </h1>

      <p style={{ color: "#b9d9f5", fontSize: "18px" }}>
        La sfida tra i comuni della Sardegna!
      </p>

      <div style={{
        background: "white",
        color: "#12304d",
        padding: "25px",
        borderRadius: "18px",
        width: "100%",
        maxWidth: "380px",
        marginTop: "25px"
      }}>
        <h2>Entra nella competizione</h2>

        <input
          placeholder="Scegli il tuo nickname"
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          style={{
            width: "100%",
            padding: "13px",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
        />

        <input
          placeholder="Scrivi il tuo comune"
          value={comune}
          onChange={(e) => setComune(e.target.value)}
          style={{
            width: "100%",
            padding: "13px",
            marginBottom: "15px",
            boxSizing: "border-box"
          }}
        />

        <button
          onClick={() => alert("Benvenuto su Island League!")}
          style={{
            width: "100%",
            padding: "15px",
            background: "#f0a52b",
            color: "#071b35",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            fontSize: "16px"
          }}
        >
          ENTRA NEL GIOCO
        </button>
      </div>

      <p style={{ marginTop: "30px", color: "#b9d9f5" }}>
        Sfida gli altri comuni. Conquista la Sardegna!
      </p>
    </main>
  );
}

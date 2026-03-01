"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ReceivePage() {
    const [code, setCode] = useState("");
    const router = useRouter();
    const [message, setMessage] = useState(null);
    const [error, setError] = useState("");

    const handleReceive = async () => {
        const res = await fetch("/api/receive", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
        });

        const data = await res.json();

        if (res.status === 404) {
            setError(data.error);
            setMessage(null);
        } else {
            setMessage(data);
            setError("");
        }
    };

    return (
        <div className="page-wrapper">

            <div className="cartoon-card">
                <button className="back-button" onClick={() => router.back()}>
                    ⬅️ Back
                </button>
                <h1 className="cartoon-title">📬 Open Cartoon Message</h1>
                <input
                    className="cartoon-input"
                    placeholder="Enter Code"
                    onChange={(e) => setCode(e.target.value)}
                />

                <button
                    className="cartoon-button cartoon-button-secondary"
                    onClick={handleReceive}
                >
                    🔓 Open It!
                </button>

                {error && <p className="error-text">{error}</p>}

                {message && (
                    <div className="code-box">
                        <h3>{message.subject}</h3>
                        <p>{message.content}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
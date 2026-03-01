"use client";

import { useState } from "react";
import Link from "next/link";

export default function SendPage() {
    const [subject, setSubject] = useState("");
    const [content, setContent] = useState("");
    const [code, setCode] = useState("");
    const [error, setError] = useState("");

    const handleSend = async () => {
        // ✅ Validation
        if (!subject.trim() || !content.trim()) {
            setError("⚠️ Subject and Message cannot be empty!");
            return;
        }

        setError(""); // clear previous error

        const res = await fetch("/api/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ subject, content }),
        });

        const data = await res.json();
        setCode(data.code);
    };

    return (
        <div className="page-wrapper">
            <div className="cartoon-card">

                <Link href="/">
                    <button className="back-button">⬅ Back</button>
                </Link>

                <h1 className="cartoon-title">✏️ Send Cartoon Message</h1>

                <input
                    className="cartoon-input"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                />

                <textarea
                    rows="4"
                    className="cartoon-textarea"
                    placeholder="Write your fun secret..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                />

                <button className="cartoon-button" onClick={handleSend}>
                    🎯 Send It!
                </button>

                {/* ❌ Error Message */}
                {error && (
                    <p className="error-text">
                        {error}
                    </p>
                )}

                {/* ✅ Code Box */}
                {code && (
                    <div className="code-box">
                        🎟 Code: {code}
                    </div>
                )}
            </div>
        </div>
    );
}
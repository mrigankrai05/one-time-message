import Link from "next/link";

export default function Home() {
  return (
    <div className="page-wrapper">
      <div className="cartoon-card">
        <h1 className="cartoon-title">🎨 One-Time Cartoon Message</h1>

        <Link href="/send">
          <button className="cartoon-button">
            🚀 Send Message
          </button>
        </Link>

        <br /><br />

        <Link href="/receive">
          <button className="cartoon-button cartoon-button-secondary">
            📩 Receive Message
          </button>
        </Link>
      </div>
    </div>
  );
}
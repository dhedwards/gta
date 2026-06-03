import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("/api/hello")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => setMessage(data.message))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="app">
      <h1>Hello World</h1>
      <p className="subtitle">React + Node.js</p>
      {loading && <p className="status">Loading from API…</p>}
      {error && <p className="error">Could not reach API: {error}</p>}
      {!loading && !error && <p className="message">{message}</p>}
    </main>
  );
}

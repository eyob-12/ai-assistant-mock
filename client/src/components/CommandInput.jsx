import { useState } from "react";
import API from "../api/api";
import "./CommandInput.css"; // Import the CSS file

export default function CommandInput({ onResponse }) {
  const [command, setCommand] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!command) return;
    setLoading(true);
    try {
      const res = await API.post("/command", { command });
      onResponse(res.data);
    } catch (err) {
      onResponse({ error: err.response?.data?.error || err.message });
    } finally {
      setLoading(false);
      setCommand("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="command-form">
      <input
        type="text"
        placeholder="e.g., Remind me to call Sarah tomorrow at 2pm..."
        className="command-input"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
      />
      <button
        type="submit"
        className="command-button"
        disabled={loading}
      >
        {loading ? "Processing..." : "Send"}
      </button>
    </form>
  );
}
import { useState } from "react";
import CommandInput from "../components/CommandInput";
import TaskList from "../components/TaskList";
import "./Dashboard.css"; // Import the CSS file

export default function Dashboard() {
  const [response, setResponse] = useState(null);

 

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1 className="dashboard-title">AI Virtual Assistant</h1>
        <p className="dashboard-subtitle">
          Your personal assistant for tasks, meetings, and emails.
        </p>
      </header>
      
      <CommandInput onResponse={setResponse} />

      {/* Use the mockResponse for initial styling if you want */}
      {response && (
        <div className="response-card">
          <h3 className="response-title">API Response</h3>
          <pre className="response-json">
            {JSON.stringify(response, null, 2)}
          </pre>
        </div>
      )}

      {/* Your other components will go here */}
      <TaskList />
    </div>
  );
}
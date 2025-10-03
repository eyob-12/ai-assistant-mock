import React, { useEffect, useState } from "react";

const TaskList = () => {
  const [tasks, setTasks] = useState([]);         // Tasks array
  const [loading, setLoading] = useState(true);   // Loading state
  const [error, setError] = useState(null);       // Error state

  // Fetch tasks from API
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/api/tasks"); // update if needed
      const data = await response.json();

      // Check if API returned an array
      if (Array.isArray(data)) {
        setTasks(data);
      } else if (Array.isArray(data.data)) {
        setTasks(data.data);
      } else {
        setTasks([]);
        console.warn("Unexpected tasks response:", data);
      }

    } catch (err) {
      console.error("Failed to fetch tasks:", err);
      setError("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  // Fetch tasks on component mount
  useEffect(() => {
    fetchTasks();

    // Optional: refresh every 30 seconds dynamically
    const interval = setInterval(fetchTasks, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <p>Loading tasks...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2>My Tasks & Reminders</h2>
      {tasks.length === 0 ? (
        <p>No tasks yet!</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task._id}>
              <strong>{task.description}</strong>{" "}
              <span>
                (Due: {new Date(task.dueDate || task.due_date).toLocaleString()})
              </span>
            </li>
          ))}
        </ul>
      )}

      <button onClick={fetchTasks} style={{ marginTop: "10px" }}>
        Refresh
      </button>
    </div>
  );
};

export default TaskList;

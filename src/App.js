import React, { useState, useEffect } from "react";

function App() {
  // Load tasks from localStorage
  const getStoredTasks = () => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  };

  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [tasks, setTasks] = useState(getStoredTasks);
  const [filter, setFilter] = useState("All");
  const [editingIndex, setEditingIndex] = useState(null);

  // Save tasks to localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add or Update task
  const addTask = () => {
    if (task.trim() === "") return;

    if (editingIndex !== null) {
      const updatedTasks = [...tasks];
      updatedTasks[editingIndex].text = task;
      updatedTasks[editingIndex].dueDate = dueDate;
      updatedTasks[editingIndex].priority = priority;
      setTasks(updatedTasks);
      setEditingIndex(null);
    } else {
      setTasks([
        ...tasks,
        { text: task, completed: false, dueDate, priority },
      ]);
    }

    setTask("");
    setDueDate("");
    setPriority("Medium");
  };

  // Toggle completion
  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  // Remove task
  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Edit task
  const editTask = (index) => {
    setTask(tasks[index].text);
    setDueDate(tasks[index].dueDate);
    setPriority(tasks[index].priority);
    setEditingIndex(index);
  };

  // Clear all tasks
  const clearAll = () => {
    setTasks([]);
  };

  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    if (filter === "Completed") return t.completed;
    if (filter === "Pending") return !t.completed;
    return true;
  });

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>📝 Advanced To-Do List</h1>

      {/* Input Section */}
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
      <button onClick={addTask}>
        {editingIndex !== null ? "Update" : "Add"}
      </button>

      {/* Filter Buttons */}
      <div style={{ margin: "15px" }}>
        <button onClick={() => setFilter("All")}>All</button>
        <button onClick={() => setFilter("Pending")}>Pending</button>
        <button onClick={() => setFilter("Completed")}>Completed</button>
        <button onClick={clearAll}>Clear All</button>
      </div>

      {/* Task List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filteredTasks.map((t, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            <span
              onClick={() => toggleTask(index)}
              style={{
                textDecoration: t.completed ? "line-through" : "none",
                cursor: "pointer",
                fontWeight: t.priority === "High" ? "bold" : "normal",
                color:
                  t.priority === "High"
                    ? "red"
                    : t.priority === "Medium"
                    ? "orange"
                    : "green",
              }}
            >
              {t.text}{" "}
              {t.dueDate && (
                <small style={{ color: "gray" }}>
                  (Due: {t.dueDate})
                </small>
              )}
            </span>
            <button
              onClick={() => editTask(index)}
              style={{ marginLeft: "10px" }}
            >
              ✏️
            </button>
            <button
              onClick={() => removeTask(index)}
              style={{ marginLeft: "5px" }}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

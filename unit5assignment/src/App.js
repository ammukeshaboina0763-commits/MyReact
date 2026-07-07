import React, { useState, useEffect } from "react";

const TodoWithTimer = () => {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([]);

  // Add Task
  const addTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      seconds: 0,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  // Timer Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setTasks((prevTasks) =>
        prevTasks.map((task) => ({
          ...task,
          seconds: task.seconds + 1,
        }))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Format Timer
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(mins).padStart(2, "0")}:${String(
      secs
    ).padStart(2, "0")}`;
  };

  return (
    <div
      style={{
        backgroundColor: "#dfeaf5",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        paddingTop: "40px",
      }}
    >
      <div
        style={{
          width: "700px",
          backgroundColor: "#d9e7f5",
          padding: "40px",
        }}
      >
        {/* Heading */}
        <h1
          style={{
            fontSize: "55px",
            fontWeight: "bold",
            color: "#111",
            marginBottom: "35px",
          }}
        >
          📝 To-Do List with Timer
        </h1>

        {/* Input Section */}
        <div
          style={{
            backgroundColor: "#f5f5f5",
            padding: "18px",
            borderRadius: "22px",
            display: "flex",
            gap: "15px",
            alignItems: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <input
            type="text"
            placeholder="Enter a new task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            style={{
              flex: 1,
              padding: "18px",
              borderRadius: "14px",
              border: "1px solid #ccc",
              fontSize: "20px",
              outline: "none",
            }}
          />

          <button
            onClick={addTask}
            style={{
              backgroundColor: "#0066e6",
              color: "white",
              border: "none",
              padding: "18px 30px",
              borderRadius: "14px",
              fontSize: "20px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <div style={{ marginTop: "25px" }}>
          {tasks.map((task) => (
            <div
              key={task.id}
              style={{
                backgroundColor: "white",
                padding: "16px 20px",
                borderRadius: "14px",
                marginBottom: "15px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
              }}
            >
              <div>
                <h3 style={{ margin: 0 }}>{task.text}</h3>

                <p
                  style={{
                    marginTop: "6px",
                    color: "#666",
                    fontSize: "14px",
                  }}
                >
                  Time: {formatTime(task.seconds)}
                </p>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                style={{
                  backgroundColor: "red",
                  color: "white",
                  border: "none",
                  padding: "10px 15px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodoWithTimer;
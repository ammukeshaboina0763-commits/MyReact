import React, { useState } from "react";

function Todo() {

  // State for tasks
  const [tasks, settasks] = useState([
    {
      id: 1,
      text: "Learn React",
      completed: true
    },
    {
      id: 2,
      text: "Build a single page react App",
      completed: false
    },
    {
      id: 3,
      text: "Complete the Assignment",
      completed: false
    }
  ]);

  // State for input
  const [newTask, setnewTask] = useState("");

  // Handle typing
  const handleChange = (event) => {
    setnewTask(event.target.value);
  };

  // Add new task
  const handleAdd = () => {

    if (newTask.trim() === "") {
      return;
    }

    const taskObject = {
      id: Date.now(),
      text: newTask,
      completed: false
    };

    settasks([...tasks, taskObject]);

    setnewTask("");
  };

  // Delete task
  const handleDelete = (id) => {

    const updatedTasks = tasks.filter(
      (task) => task.id !== id
    );

    settasks(updatedTasks);
  };

  // Check / uncheck task
  const handleCheck = (id) => {

    const updatedTasks = tasks.map((task) => {

      if (task.id === id) {
        return {
          ...task,
          completed: !task.completed
        };
      }

      return task;
    });

    settasks(updatedTasks);
  };

  return (
    <div className="container">

      <h1>To-Do List</h1>

      <div className="input-section">

        <input
          type="text"
          placeholder="Add a new task..."
          value={newTask}
          onChange={handleChange}
        />

        <button onClick={handleAdd}>
          Add
        </button>

      </div>

      <div className="task-list">

        {
          tasks.map((task) => (

            <div className="task-item" key={task.id}>

              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => handleCheck(task.id)}
              />

              <p className={task.completed ? "check" : ""}>
                {task.text}
              </p>

              <button
                className="delete-btn"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </button>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default Todo;
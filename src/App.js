import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  //date
  const [date, setDate] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => {
      clearInterval(timer);
    };
  }, []);

  //todolist
  //task input
  const [task, setTask] = useState("");

  //filter
  const [filter, setFilter] = useState("all");

  //tasks list get form localstorage
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  //save in localstorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  //add task
  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = { text: task, completed: false };
    setTasks([...tasks, newTask]);
    setTask("");
  };

  //key event
  const hanldKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  //delete task
  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  //toggle completed
  const toggleTask = (index) => {
    const update = [...tasks];
    update[index].completed = !update[index].completed;
    setTasks(update);
  };

  //handledit task
  const editTask = (index) => {
    const newText = prompt("Nhập nội dung mới:", tasks[index].text);
    if (newText && newText.trim() !== "") {
      const update = [...tasks];
      update[index].text = newText.trim();
      setTasks(update);
    }
  };

  //handlefilter task
  const filterTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  return (
    <div className="App">
      <h1>{date.toLocaleString()}</h1>
      <input
        placeholder="Input Task"
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        onKeyDown={hanldKeyDown}
      />
      <button onClick={addTask}>Add</button>

      {/* filter */}
      <div className="filters">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("active")}>Active</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      {/*list */}
      <ul>
        {filterTasks.map((task, index) => (
          <li key={index} className={task.completed ? "done" : ""}>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(index)}
            />
            {task.text}
            <button onClick={() => editTask(index)}>Edit</button>
            <button onClick={() => deleteTask(index)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;

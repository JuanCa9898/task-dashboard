import { useState, useEffect } from 'react'
import Header from "./components/Header";
import StatsPanel from "./components/StatsPanel";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks");
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask(text, priority) {
    setTasks ([
      ...tasks,
      {
        text,
        completed: false,
        priority
      }
    ]);
  }

  function toggleTask(index) {
    const updatedTasks = tasks.map((task, i) => 
      i === index
        ? {...task, completed: !task.completed}
        : task
    );
    setTasks(updatedTasks);
  }

  function deleteTask(index) {
    const updatedTasks = tasks.filter((_, i) => i !== index);
    setTasks(updatedTasks);
  }

  return (

      <div className = "container">

        <Header />

        <StatsPanel tasks={tasks} />

        <TaskInput addTask={addTask} />

        <TaskList 
          tasks={tasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />

      </div>
  );
}

export default App

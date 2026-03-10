import { useState } from 'react'
import Header from "./components/Header";
import StatsPanel from "./components/StatsPanel";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);

  return (

      <div className = "container">

        <Header />

        <StatsPanel tasks={tasks} />

        <TaskInput />

        <TaskList tasks={tasks} />

      </div>
  );
}

export default App

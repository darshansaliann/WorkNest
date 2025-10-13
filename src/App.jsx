import React, { useEffect, useState } from 'react'
import Taskform from './Components/Taskform'
import Tasklist from './Components/Tasklist'
import Progresstracker from './Components/Progresstracker'

export default function App() {
  const [tasks, settasks] = useState([]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  })

  const addTask = (task) => {
    settasks([...tasks,task]);
  }
  return (
    <div>
      <h1>Work Nest</h1>
      <p>Your friendly Task Manager</p>
      <Taskform addTask={addTask} />
      <Tasklist tasks={tasks}
      updateTask = {updateTask}
      deleteTask = {deleteTask}/>
      <Progresstracker />
      <button>Clear All my Task</button>
    </div>
  )
}

import React from 'react'

function Tasklist({ tasks }, { updateTask }, { deleteTask }) {
  return (
    <div>
      <ul>
        {tasks.map((task, index) => {
          <li>
            <div>
              {task.text}
              <small>{tasks.priority} {tasks.category}</small>
            </div>
            <div>
              <button>Complete</button>
              <button>Delete</button>
            </div>
          </li>
        })}
      </ul>
    </div>
  )
}

export default Tasklist
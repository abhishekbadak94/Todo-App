import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    if (task !== "") {
      setList([...list, task]);
      setTask("");
    }
  };

  const deleteTask = (index) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  return (
    <div className="container">
      <h1>📄 TODO APP</h1>

      <input
        type="text"
        placeholder="Enter task...."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />
      <button onClick={addTask}>➕ Add</button>

      <ul>
        {
          list.map((item, index) => (
            <li key={index}>
              {item}
              <button onClick={() => deleteTask(index)}>🗑️ Delete </button>
            </li>
          ))
        }
      </ul>


    </div>
  );


}
export default App;

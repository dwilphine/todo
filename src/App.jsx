import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { Plus } from "lucide-react";
import { Trash } from "lucide-react";
import { CheckCircle } from "lucide-react";
import "./App.css";

function App() {
  const iconSize =16
  const [formData, setFormData] = useState({
    title: "",
    desc: "",
    isComplete: false,
  });

  const [taskList, setTaskList] = useState([]);

  function handleChange(event) {
    setFormData((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  }

  function add(task) {
    const newTask = { ...task, id: uuidv4() };
    setTaskList((previous) => [...previous, newTask]);
    setFormData({ title: "", desc: "" });
  }

  function deleteTask(id) {
    const newList = taskList.filter((t) => t.id !== id);
    setTaskList(newList);
  }

  function complete(id) {
    setTaskList((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  }

  return (
    <div className="app-container">
      <form>
        <input
          type="text"
          name="title"
          placeholder="Enter task"
          onChange={handleChange}
          value={formData.title}
        />
        <input
          type="text"
          name="desc"
          placeholder="Enter task description"
          onChange={handleChange}
          value={formData.desc}
        />
        <button type="button" className="add-btn" onClick={() => add(formData)}>
          <Plus color="green" size={iconSize} /> Ajouter
        </button>
      </form>

      <div>
        <h2>To do</h2>
        <ul>
          {taskList
            .filter((task) => !task.isComplete)
            .map((task) => (
              <li key={task.id}>
                <div className="task-info">
                  <p className="title">{task.title}</p>
                  <p className="desc">{task.desc}</p>
                </div>
                <div className="task-actions">
                  <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                    <Trash color="red" size={iconSize} />
                    Delete
                  </button>
                  <button className="complete-btn" onClick={() => complete(task.id)}>
                    <CheckCircle color="green" size={iconSize} />
                    Complete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </div>

      <div>
        <h2>Completed</h2>
        <ul>
          {taskList
            .filter((task) => task.isComplete)
            .map((task) => (
              <li key={task.id} className="completed">
                <div className="task-info">
                  <p className="title">{task.title}</p>
                  <p className="desc">{task.desc}</p>
                </div>
                <div className="task-actions">
                  <button className="undo-btn" onClick={() => complete(task.id)}>
                    <CheckCircle color="green" size={iconSize} />
                    Undo
                  </button>
                  <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                    <Trash color="red" size={iconSize} />
                    Delete
                  </button>
                </div>
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

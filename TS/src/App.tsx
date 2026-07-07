import { useState } from "react";

interface Task {
  id: number;
  name: string;
}

function App() {
  const [input, setInput] = useState<string>("");
  const [tasks, setTasks] = useState<Task[]>([]);

  const addTask = (): void => {
    if (input.trim() === "") return;

    const newTask: Task = {
      id: Date.now(),
      name: input,
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>My Tasks</h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
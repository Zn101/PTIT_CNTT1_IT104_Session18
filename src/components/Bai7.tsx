import React, { useReducer, useEffect, useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

interface Task {
  id: number;
  name: string;
}

type Action =
  | { type: "ADD"; payload: string }
  | { type: "DELETE"; payload: number }
  | { type: "LOAD"; payload: Task[] };

function taskReducer(state: Task[], action: Action): Task[] {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        { id: Date.now(), name: action.payload }
      ];
    case "DELETE":
      return state.filter(task => task.id !== action.payload);
    case "LOAD":
      return action.payload;
    default:
      return state;
  }
}

export default function Bai7() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [input, setInput] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("tasks");
    if (saved) {
      dispatch({ type: "LOAD", payload: JSON.parse(saved) });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleAdd = () => {
    if (!input.trim()) return;
    dispatch({ type: "ADD", payload: input.trim() });
    setInput("");
  };

  const handleDelete = (id: number) => {
    dispatch({ type: "DELETE", payload: id });
  };

  return (
    <div>
      <div className="d-flex mb-2">
      <input
        type="text"
        className="form-control me-2"
        placeholder="Nhập tên công việc"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleAdd}>
        Thêm
      </button>
    </div>
      <ul className="list-group">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            {task.name}
            <button
              className="btn btn-danger"
              onClick={() => handleDelete(task.id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

import React, { useReducer, useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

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
      return [...state, { id: Date.now(), name: action.payload }];
    case "DELETE":
      return state.filter((task) => task.id !== action.payload);
    case "LOAD":
      return action.payload;
    default:
      return state;
  }
}

export default function Bai8() {
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [input, setInput] = useState("");
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);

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
    setTaskToDelete(id); // bật modal
  };

  const confirmDelete = () => {
    if (taskToDelete !== null) {
      dispatch({ type: "DELETE", payload: taskToDelete });
      setTaskToDelete(null);
    }
  };

  const cancelDelete = () => {
    setTaskToDelete(null);
  };

  return (
    <div className="container mt-3">
      <div className="d-flex mb-3">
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
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(task.id)}
            >
              Xóa
            </button>
          </li>
        ))}
      </ul>
      {taskToDelete !== null && (
        <div
          className="modal fade show"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Xác nhận</h5>
                <button type="button" className="btn-close" onClick={cancelDelete}></button>
              </div>
              <div className="modal-body">
                <p>Bạn có chắc muốn xóa công việc này?</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={cancelDelete}>
                  Hủy
                </button>
                <button className="btn btn-danger" onClick={confirmDelete}>
                  Xóa
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

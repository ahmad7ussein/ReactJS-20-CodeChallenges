import { useState } from "react";
import { todoItems } from "../data/sampleData";

export default function Challenge13_TodoCheckbox() {
  const [todos, setTodos] = useState(todoItems);

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  return (
    <ul className="list">
      {todos.map((todo) => (
        <li key={todo.id} className="card row">
          <label className="row">
            <input
              type="checkbox"
              checked={todo.done}
              onChange={() => toggleTodo(todo.id)}
            />
            <span
              style={{
                textDecoration: todo.done ? "line-through" : "none",
              }}
            >
              {todo.text}
            </span>
          </label>
        </li>
      ))}
    </ul>
  );
}

import { useState } from "react";
import "./App.css";

function App() {
  // 1. State lưu danh sách công việc
  const [todos, setTodos] = useState([
    { id: 1, text: "Học React cơ bản", completed: false },
    { id: 2, text: "Làm dự án Todo List", completed: true },
  ]);

  // 2. State lưu nội dung ô input đang nhập
  const [inputValue, setInputValue] = useState("");

  // 3. Xử lý khi bấm nút "Thêm" hoặc nhấn Enter
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInputValue("");
  };

  // 4. Xử lý khi hoàn thành/chưa hoàn thành
  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  // 5. Xử lý khi xóa công việc
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-container">
      <h1>Todo List</h1>

      {/* Form nhập công việc mới */}
      <form onSubmit={handleAddTodo} className="todo-form">
        <input
          type="text"
          placeholder="Nhập công việc cần làm..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Thêm</button>
      </form>

      {/* Danh sách hiển thị */}
      <ul className="todo-list">
        {todos.length === 0 ? (
          <p className="empty-text">Hôm nay bạn không có việc gì cần làm!</p>
        ) : (
          todos.map((todo) => (
            <li
              key={todo.id}
              className={`todo-item ${todo.completed ? "completed" : ""}`}
            >
              <div className="todo-content" onClick={() => toggleTodo(todo.id)}>
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span>{todo.text}</span>
              </div>
              <button
                className="delete-btn"
                onClick={() => deleteTodo(todo.id)}
              >
                Xóa
              </button>
            </li>
          ))
        )}
      </ul>

      {/* Thống kê */}
      <div className="todo-footer">
        <span>Tổng số: {todos.length} việc</span> |{" "}
        <span>Đã xong: {todos.filter((t) => t.completed).length} việc</span>
      </div>
    </div>
  );
}

export default App;

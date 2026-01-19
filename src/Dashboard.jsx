import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import { useState } from "react";

function Dashboard() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [editText, setEditText] = useState("");

  const addTodo = () => {
    if (!input.trim()) return;
    setTodos([...todos, input]);
    setInput("");
  };

  // ✅ DELETE TODO
  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  // ✅ START EDIT
  const editTodo = (index) => {
    setEditIndex(index);
    setEditText(todos[index]);
  };

  // ✅ SAVE EDIT
  const saveEdit = () => {
    const updatedTodos = [...todos];
    updatedTodos[editIndex] = editText;
    setTodos(updatedTodos);
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div>
      <h2>Dashboard (Authorized)</h2>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={addTodo}>Add</button>

      {todos.map((t, i) => (
        <div key={i}>
          {editIndex === i ? (
            <>
              <input
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
              />
              <button onClick={saveEdit}>Save</button>
            </>
          ) : (
            <>
              <p>{t}</p>
              <button onClick={() => editTodo(i)}>Edit</button>
              <button onClick={() => deleteTodo(i)}>Delete</button>
            </>
          )}
        </div>
      ))}

      <button onClick={() => signOut(auth)}>Logout</button>
    </div>
  );
}

export default Dashboard;

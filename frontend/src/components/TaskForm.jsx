import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    const success = await onAddTask({ title, description, priority });

    if (success) {
      setTitle("");
      setDescription("");
      setPriority("medium");
    }
    setPriority("medium");
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="task-form-title">Nowe zadanie</h2>

      <div className="task-form-row">
        <input
          type="text"
          placeholder="Tytuł zadania"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="low">Niski priorytet</option>
          <option value="medium">Średni priorytet</option>
          <option value="high">Wysoki priorytet</option>
        </select>
      </div>

      <textarea
        placeholder="Opis zadania"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />

      <button type="submit">Dodaj zadanie</button>
    </form>
  );
}

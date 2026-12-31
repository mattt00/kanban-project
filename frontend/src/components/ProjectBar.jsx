import { useState } from "react";

export default function ProjectBar({
  projects,
  selectedProjectId,
  onSelectProject,
  onAddProject,
}) {
  const [name, setName] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!name.trim()) return;

    const success = await onAddProject({ name: name.trim() });

    if (success) {
      setName("");
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2 className="task-form-title">Dodaj nowy projekt</h2>

      {projects.length === 0 ? (
        <p>Nie ma jeszcze żadnego projektu. Dodaj pierwszy poniżej.</p>
      ) : (
        <select
          value={selectedProjectId ?? ""}
          onChange={(event) => onSelectProject(Number(event.target.value))}
        >
          {projects.map((project) => (
            <option key={project.id} value={project.id}>
              {project.name}
            </option>
          ))}
        </select>
      )}

      <input
        type="text"
        placeholder="Nazwa nowego projektu"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={255}
      />

      <button type="submit">Dodaj projekt</button>
    </form>
  );
}
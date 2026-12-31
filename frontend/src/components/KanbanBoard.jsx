import { useState } from "react";
import TaskEditForm from "./TaskEditForm";

const columns = [
  { key: "todo", title: "Do zrobienia" },
  { key: "in_progress", title: "W trakcie" },
  { key: "done", title: "Zakończone" },
];

const priorityLabels = {
  low: "Niski",
  medium: "Średni",
  high: "Wysoki",
};

export default function KanbanBoard({
  tasks,
  onDeleteTask,
  onDragEndTask,
  onEditTask,
}) {
  const [dragOverColumn, setDragOverColumn] = useState(null);
  const [draggedTaskId, setDraggedTaskId] = useState(null);
  const [editingTaskId, setEditingTaskId] = useState(null);

  const handleSaveEdit = async (taskId, taskData) => {
    const success = await onEditTask(taskId, taskData);

    if (success) {
      setEditingTaskId(null);
    }

    return success;
  };

  const getTasksByStatus = (status) =>
    tasks.filter((task) => task.status === status);

    const handleDrop = (event, newStatus) => {
      event.preventDefault();
        
      const taskId = Number(event.dataTransfer.getData("taskId"));
        
      if (!taskId) {
        return;
      }
      setDragOverColumn(null);
      setDraggedTaskId(null);
      onDragEndTask(taskId, newStatus);
    };

  return (
    <div className="board">
      {columns.map((column) => {
        const columnTasks = getTasksByStatus(column.key);

        return (
          <section
            className={`column column-${column.key} ${
              dragOverColumn === column.key ? "column-drag-over" : ""
            }`}
            key={column.key}
            onDragOver={(event) => {
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
              setDragOverColumn(column.key);
            }}
            onDragLeave={(event) => {
              const nextElement = event.relatedTarget;

              if (!nextElement || !event.currentTarget.contains(nextElement)) {
                setDragOverColumn(null);
              }
            }}
            onDrop={(event) => handleDrop(event, column.key)}
          >
            <div className="column-header">
              <h2>{column.title}</h2>
              <span>{columnTasks.length}</span>
            </div>

            <div className="column-body">
              {columnTasks.length === 0 && (
                <p className="empty-text">Brak zadań</p>
              )}

              {columnTasks.map((task) => {
                const isEditing = editingTaskId === task.id;

                return (
                  <article
                    className={`task-card task-card-${task.priority || "medium"} ${
                      draggedTaskId === task.id ? "task-card-dragging" : ""
                    }`}
                    draggable={!isEditing}
                    onDragStart={(event) => {
                      event.dataTransfer.setData("taskId", task.id.toString());
                      event.dataTransfer.effectAllowed = "move";
                      setDraggedTaskId(task.id);
                    }}
                    onDragEnd={() => {
                      setDragOverColumn(null);
                      setDraggedTaskId(null);
                    }}
                    key={task.id}
                  >
                    {isEditing ? (
                      <TaskEditForm
                        task={task}
                        onSave={handleSaveEdit}
                        onCancel={() => setEditingTaskId(null)}
                      />
                    ) : (
                      <>
                        <div className="task-card-header">
                          <h3>{task.title}</h3>

                          <span
                            className={`priority-badge priority-${task.priority || "medium"}`}
                          >
                            {priorityLabels[task.priority] || "Średni"}
                          </span>
                        </div>

                        <p>{task.description}</p>

                        <div className="task-actions">
                          {task.status !== "todo" && (
                            <button onClick={() => onDragEndTask(task.id, "todo")}>
                              Przenieś do Do zrobienia
                            </button>
                          )}

                          {task.status !== "in_progress" && (
                            <button
                              onClick={() => onDragEndTask(task.id, "in_progress")}
                            >
                              Przenieś do W trakcie
                            </button>
                          )}

                          {task.status !== "done" && (
                            <button onClick={() => onDragEndTask(task.id, "done")}>
                              Przenieś do Zakończone
                            </button>
                          )}

                          <button
                            className="edit-btn"
                            onClick={() => setEditingTaskId(task.id)}
                          >
                            Edytuj
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => onDeleteTask(task.id)}
                          >
                            Usuń
                          </button>
                        </div>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
import { useEffect, useState } from "react";
import {
  getTasks,
  createTaskApi,
  deleteTaskApi,
  updateTaskApi,
} from "./api/tasksApi";
import KanbanBoard from "./components/KanbanBoard";
import TaskForm from "./components/TaskForm";
import "./index.css";
import "./App.css";
import { getProjects, createProjectApi } from "./api/projectsApi";
import ProjectBar from "./components/ProjectBar";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const visibleTasks = tasks.filter(
    (task) => task.project_id === selectedProjectId
  );

  useEffect(() => {
    getTasks()
      .then((data) => {
        setTasks(data);
      })
      .catch((error) => {
        console.error("Błąd pobierania zadań:", error);
      });

    getProjects()
      .then((data) => {
        setProjects(data);
        setSelectedProjectId(data[0]?.id ?? null);
      })
      .catch((error) => {
        console.error("Błąd pobierania projektów:", error);
      });
  }, []);

  const addProject = async (newProject) => {
    try {
      const createdProject = await createProjectApi(newProject);

      setProjects((prev) => [...prev, createdProject]);
      setSelectedProjectId(createdProject.id);
      return true;
    } catch (error) {
      console.error("Błąd dodawania projektu:", error);
      alert("Nie udało się dodać projektu.");
      return false;
    }
  };

  const addTask = async (newTask) => {
    try {
      const createdTask = await createTaskApi({
        ...newTask,
        project_id: selectedProjectId,
        status: "todo",
      });

      setTasks((prev) => [...prev, createdTask]);
      return true;
    } catch (error) {
      console.error("Błąd dodawania zadania:", error);
      alert("Nie udało się dodać zadania.");
      return false;
    }
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Czy na pewno chcesz usunąć to zadanie?")) return;

    try {
      await deleteTaskApi(taskId);

      setTasks((prev) =>
        prev.filter((task) => task.id !== taskId)
      );
    } catch (error) {
      console.error("Błąd usuwania zadania:", error);
      alert("Nie udało się usunąć zadania.");
    }
  };

  const updateTaskStatus = async (taskId, newStatus) => {
    try {
      const task = tasks.find((task) => task.id === taskId);

      if (!task) {
        return;
      }

      const updatedTask = await updateTaskApi(taskId, {
        project_id: task.project_id,
        title: task.title,
        description: task.description,
        status: newStatus,
      });

      setTasks((prev) =>
        prev.map((task) =>
          task.id === taskId ? updatedTask : task
        )
      );
    } catch (error) {
      console.error("Błąd zmiany statusu zadania:", error);
      alert("Nie udało się zmienić statusu zadania.");
    }
  };

  const editTask = async (taskId, taskData) => {
    try {
      const updatedTask = await updateTaskApi(taskId, taskData);

      setTasks((prev) =>
        prev.map((task) => (task.id === taskId ? updatedTask : task))
      );
      return true;
    } catch (error) {
      console.error("Błąd edycji zadania:", error);
      alert("Nie udało się zapisać zmian w zadaniu.");
      return false;
    }
  };
  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Aplikacja webowa wspierająca zarządzanie procesem realizacji projektów</h1>
        </div>
      </header>

      <ProjectBar
        projects={projects}
        selectedProjectId={selectedProjectId}
        onSelectProject={setSelectedProjectId}
        onAddProject={addProject}
      />

      {selectedProjectId && <TaskForm onAddTask={addTask} />}
      <KanbanBoard
        tasks={visibleTasks}
        onDeleteTask={deleteTask}
        onDragEndTask={updateTaskStatus}
        onEditTask={editTask}
      />
    </div>
  );
}
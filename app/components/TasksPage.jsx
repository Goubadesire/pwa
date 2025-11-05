"use client";

import { useState, useEffect } from "react";
import { getAllTasks, saveTask } from "../lib/indexedDB";
import { requestNotificationPermission, notify } from "../lib/notifications";
import { AiOutlinePlus, AiOutlineCheck } from "react-icons/ai";

export default function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [reminderTime, setReminderTime] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    requestNotificationPermission();

    async function loadTasks() {
      const allTasks = await getAllTasks();
      setTasks(allTasks || []);
    }
    loadTasks();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      tasks.forEach(async (task) => {
        if (task.reminder && task.reminder <= now && !task.notified) {
          notify(`Rappel: ${task.title}`, { body: "Il est temps de faire cette tâche !" });
          task.notified = true;
          await saveTask(task);
          setTasks([...tasks]);
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [tasks]);

  const addTask = async () => {
    if (!newTaskTitle.trim()) return;

    const newTask = {
      id: Date.now(),
      title: newTaskTitle,
      completed: false,
      reminder: reminderTime ? new Date(reminderTime).getTime() : null,
      notified: false,
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    await saveTask(newTask);

    setNewTaskTitle("");
    setReminderTime("");
    setIsModalOpen(false);
  };

  const toggleTask = async (taskId) => {
    const updatedTasks = tasks.map((task) => {
      if (task.id === taskId) task.completed = !task.completed;
      return task;
    });
    setTasks(updatedTasks);
    const taskToSave = updatedTasks.find((t) => t.id === taskId);
    await saveTask(taskToSave);
  };

  const resetModal = () => {
    setNewTaskTitle("");
    setReminderTime("");
    setIsModalOpen(false);
  };

  return (
    <div className="p-4 min-h-screen relative bg-gray-50 text-gray-900">
      <h1 className="text-2xl font-bold mb-6">Mes Tâches</h1>

      {/* Liste des tâches */}
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            className={`relative flex items-start p-4 rounded-xl border shadow hover:shadow-lg transition-shadow duration-200 
              ${task.completed ? "bg-gray-100 line-through text-gray-500" : "bg-white"}`}
          >
            {/* Badge rappel */}
            {task.notified && (
              <span className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-600">
                🔔
              </span>
            )}

            {/* Checkbox stylée */}
            <button
              onClick={() => toggleTask(task.id)}
              className={`flex items-center justify-center w-6 h-6 mr-3 rounded-full border 
                ${task.completed ? "bg-blue-600 border-blue-600" : "border-gray-300"} transition-colors`}
            >
              {task.completed && <AiOutlineCheck className="text-white w-4 h-4" />}
            </button>

            <div className="flex-1">
              <p className="font-semibold text-base">{task.title}</p>
              {task.reminder && (
                <span className="text-xs text-gray-400 mt-1 block">
                  {new Date(task.reminder).toLocaleString()}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bouton flottant */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-22 right-4 bg-blue-600 text-white p-4 rounded-full shadow-lg
                   flex items-center justify-center z-50 hover:bg-blue-700 hover:scale-110
                   transition-transform duration-200 animate-pulse"
      >
        <AiOutlinePlus size={28} />
      </button>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={resetModal}
          ></div>

          {/* Contenu modal */}
          <div className="relative z-50 bg-white p-6 rounded-2xl shadow-xl w-11/12 max-w-sm animate-fadeIn text-gray-900">
            <h2 className="text-xl font-semibold mb-4 text-center">Nouvelle Tâche</h2>

            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Titre"
              className="w-full p-2 border rounded-md mb-2"
            />

            <input
              type="datetime-local"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value)}
              className="w-full p-2 border rounded-md mb-2"
            />

            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={resetModal}
                className="px-4 py-2 border rounded-md"
              >
                Annuler
              </button>
              <button
                onClick={addTask}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

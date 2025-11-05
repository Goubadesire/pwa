import { openDB } from "idb";

export async function getDB() {
  return openDB("dailyflow-db", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("tasks")) {
        const store = db.createObjectStore("tasks", { keyPath: "id" });
        store.createIndex("status", "status");
      }
    },
  });
}

// Ajouter ou mettre à jour une tâche
export async function saveTask(task) {
  const db = await getDB();
  await db.put("tasks", task);
}

// Supprimer une tâche
export async function deleteTask(id) {
  const db = await getDB();
  await db.delete("tasks", id);
}

// Récupérer toutes les tâches
export async function getAllTasks() {
  const db = await getDB();
  return db.getAll("tasks");
}

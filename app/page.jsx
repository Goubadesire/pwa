"use client";

import { useState } from "react";
import TasksPage from "../app/components/TasksPage";
import BottomNav from "../app/components/BottomNav";
import NotificationsPage from "../app/components/NotificationsPage";
import SettingsPage from "../app/components/SettingsPage";

export default function Page() {
  const [activeTab, setActiveTab] = useState("tasks");

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        {activeTab === "tasks" && <TasksPage />}
        {activeTab === "notifications" && <NotificationsPage />}
        {activeTab === "settings" && <SettingsPage />}
      </main>
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </div>
  );
}

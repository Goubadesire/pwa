export default function BottomNav({ active, onChange }) {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 flex justify-around py-2 shadow-md">
      <button
        className={`flex-1 text-center py-2 ${active === 'tasks' ? 'text-blue-600 font-bold' : 'text-gray-500'}`}
        onClick={() => onChange('tasks')}
      >
        📝<br />
        Tâches
      </button>
      <button
        className={`flex-1 text-center py-2 ${active === 'notifications' ? 'text-blue-600 font-bold' : 'text-gray-500'}`}
        onClick={() => onChange('notifications')}
      >
        🔔<br />
        Notifications
      </button>
      <button
        className={`flex-1 text-center py-2 ${active === 'settings' ? 'text-blue-600 font-bold' : 'text-gray-500'}`}
        onClick={() => onChange('settings')}
      >
        ⚙️<br />
        Paramètres
      </button>
    </nav>
  );
}

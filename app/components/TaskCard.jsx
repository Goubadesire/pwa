export default function TaskCard({ title, description, onMoveLeft, onMoveRight, reminded }) {
  return (
    <div className={`p-2 mb-2 border rounded-md bg-white shadow ${reminded ? "border-red-500" : "border-gray-300"}`}>
      <h3 className="font-semibold">{title}</h3>
      {description && <p className="text-sm text-gray-500">{description}</p>}

      <div className="flex justify-between mt-2">
        {onMoveLeft && <button onClick={onMoveLeft} className="text-sm">⬅️</button>}
        {onMoveRight && <button onClick={onMoveRight} className="text-sm">➡️</button>}
      </div>

      {reminded && <span className="text-red-600 text-xs font-bold mt-1 block">🔔 Rappel</span>}
    </div>
  );
}


import React, { useState } from "react";
 
export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}
 
interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}
 
const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onEdit, onDelete }) => {
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(todo.title);
 
  const handleEdit = () => {
    if (editValue.trim()) {
      onEdit(todo.id, editValue.trim());
      setEditing(false);
    }
  };
 
    return (
    <div
      className={`
        flex items-center justify-between
        bg-white border border-zinc-200 rounded-xl
        px-4 py-3
        transition
        ${todo.completed ? "opacity-60" : "opacity-100"}
      `}
    >
      <div className="flex items-center gap-3 flex-1">
        {/* Custom Checkbox */}
        <label className="relative flex items-center cursor-pointer group">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            className="peer appearance-none w-5 h-5 rounded-full border-2 border-orange-300 bg-[#FFF6ED] checked:bg-orange-400 checked:border-orange-400 transition-all shadow-sm focus:ring-2 focus:ring-orange-200 focus:outline-none"
          />
          <span className="absolute left-0 top-0 w-5 h-5 flex items-center justify-center pointer-events-none">
            {/* Checkmark SVG shown only if checked */}
            {todo.completed && (
              <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 20 20">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l3 3 7-7" />
              </svg>
            )}
          </span>
        </label>

        {/* Title / Edit */}
        {editing ? (
          <div className="flex items-center gap-2 w-full">
            <input
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={handleEdit}
              onKeyDown={(e) => e.key === "Enter" && handleEdit()}
              autoFocus
              className="flex-1 bg-transparent border-b border-zinc-300 text-[15px] focus:outline-none"
            />
            <button
              onClick={handleEdit}
              className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-lg text-sm font-medium hover:bg-orange-200 transition"
            >
              Save
            </button>
          </div>
        ) : (
          <span
            className={`
              text-[15px]
              ${todo.completed ? "line-through text-zinc-400" : "text-zinc-700"}
            `}
          >
            {todo.title}
          </span>
        )}
      </div>
 
      {/* Actions */}
      <div className="flex items-center gap-3">
        {!editing && (
          <button
            onClick={() => setEditing(true)}
            className="text-sm text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition"
          >
            Edit
          </button>
        )}
 
        <button
          onClick={() => onDelete(todo.id)}
          className="text-sm text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
 
};
 
export default TodoItem;
"use client";
 
import { useState } from "react";
 
interface TodoInputProps {
  onAdd: (title: string) => void;
}
 
const TodoInput: React.FC<TodoInputProps> = ({ onAdd }) => {
  const [value, setValue] = useState("");
  const [showPopup, setShowPopup] = useState(false);
 
  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value.trim());
      setValue("");
    } else {
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 1800);
    }
  };
 
   return (
    <>
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center z-50">
          <div className="bg-white px-8 py-4 rounded-xl shadow-lg border border-blue-200 text-blue-700 font-semibold text-lg animate-bounce">
            Please type a task before adding!
          </div>
        </div>
      )}
      <div className="flex items-center gap-2 p-2 bg-white rounded-full shadow-md border border-gray-200" style={{ maxWidth: 400 }}>
        <input
          type="text"
          className="flex-1 px-6 py-3 rounded-full bg-white border-none focus:outline-none text-lg"
          placeholder="Add a new task..."
          value={value}
          onChange={e => setValue(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleAdd()}
        />
        <button
          className="px-5 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition font-semibold shadow"
          onClick={handleAdd}
        >
          Add
        </button>
      </div>
    </>
  );
};
 
export default TodoInput;

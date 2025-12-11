
import React from "react";
import TodoItem, { Todo } from "./TodoItem";
 
interface TodoListProps {
  todos: Todo[];
  onToggle: (id: string) => void;
  onEdit: (id: string, title: string) => void;
  onDelete: (id: string) => void;
}
 
const TodoList: React.FC<TodoListProps> = ({ todos, onToggle, onEdit, onDelete }) => {
   return (
    <ul className="flex flex-col gap-3">
      {todos.length === 0 ? (
        <div className="text-zinc-400 text-sm py-6">No tasks yet</div>
      ) : (
        todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      )}
    </ul>
  );
};
 
export default TodoList;
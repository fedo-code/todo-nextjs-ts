"use client";
import React, { useEffect, useState } from "react";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";
import useLocalStorage from "../hooks/useLocalStorage";
import { Todo } from "../components/TodoItem";

export default function Home() {
  const [todos, setTodos] = useLocalStorage<Todo[]>("todos", []);

  const completedCount = todos.filter((t) => t.completed).length;
  const pendingCount = todos.length - completedCount;
  const totalCount = todos.length;
  const percent =
    totalCount === 0
      ? 0
      : Math.round((completedCount / totalCount) * 100);
  const lastTask = todos.length > 0 ? todos[todos.length - 1].title : "-";
  const firstPending = todos.find((t) => !t.completed)?.title || "-";

  const addTodo = (title: string) => {
    setTodos([
      ...todos,
      {
        id:
          typeof crypto !== "undefined" && crypto.randomUUID
            ? crypto.randomUUID()
            : Math.random().toString(36).slice(2),
        title,
        completed: false,
      },
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const editTodo = (id: string, title: string) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, title } : todo))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const clearAll = () => {
    if (window.confirm("Are you sure you want to clear all tasks?")) {
      setTodos([]);
    }
  };

  // Motivational quotes array
  const quotes = [
    "Success is the sum of small efforts, repeated day in and day out.",
    "The secret of getting ahead is getting started.",
    "Don’t watch the clock; do what it does. Keep going.",
    "Great things are done by a series of small things brought together.",
    "It always seems impossible until it’s done.",
    "Your only limit is your mind.",
    "Dream big. Start small. Act now.",
    "Every accomplishment starts with the decision to try.",
    "Push yourself, because no one else is going to do it for you.",
    "Small steps every day.",
  ];
  // Use state and effect to avoid hydration error
  const [randomQuote, setRandomQuote] = useState("");
  useEffect(() => {
    setRandomQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  return (
    <main className="min-h-screen bg-[#FFF6ED] flex flex-col md:flex-row justify-center items-start py-10 px-4 gap-8">
      {/* DASHBOARD BOX */}
      <aside className="w-full md:w-64 bg-[#FFF3E0] border border-zinc-200 rounded-2xl shadow-sm p-6 mb-8 md:mb-0 flex flex-col items-start gap-4">
        <h2 className="text-xl font-bold text-blue-600 mb-2">Dashboard</h2>
        {/* Motivational Quote */}
        <div className="w-full bg-gradient-to-r from-[#FFEAD6] to-[#FFF6ED] rounded-xl p-4 mb-2 border-l-4 border-orange-200 shadow-sm">
          <span className="italic text-orange-700 font-medium text-sm leading-relaxed block text-center">
            {randomQuote && `“${randomQuote}”`}
          </span>
        </div>
        <div className="flex flex-col gap-2 w-full">
          <div className="flex justify-between w-full text-zinc-700 font-medium">
            <span>Total Tasks</span>
            <span className="font-bold text-zinc-800">{totalCount}</span>
          </div>
          <div className="flex justify-between w-full text-zinc-700 font-medium">
            <span>Completed Tasks</span>
            <span className="font-bold text-green-600">{completedCount}</span>
          </div>
          <div className="flex justify-between w-full text-zinc-700 font-medium">
            <span>Pending Tasks</span>
            <span className="font-bold text-red-500">{pendingCount}</span>
          </div>
          <div className="flex justify-between w-full text-zinc-700 font-medium">
            <span>Completion</span>
            <span className="font-bold text-blue-500">{percent}%</span>
          </div>
        </div>
        <div className="w-full h-2 bg-zinc-200 rounded-full my-2">
          <div
            className="h-2 bg-blue-500 rounded-full transition-all"
            style={{ width: percent + "%" }}
          ></div>
        </div>
        <div className="flex flex-col gap-1 w-full text-sm mt-2">
          <div>
            <span className="font-medium text-zinc-700">Last Task:</span>{" "}
            <span className="text-zinc-600">{lastTask}</span>
          </div>
          <div>
            <span className="font-medium text-zinc-700">First Pending:</span>{" "}
            <span className="text-zinc-600">{firstPending}</span>
          </div>
        </div>
        <button
          className="mt-4 px-4 py-2 bg-red-100 text-red-600 rounded-lg font-semibold hover:bg-red-200 transition w-full"
          onClick={clearAll}
        >
          Clear All
        </button>
      </aside>

      {/* MAIN CARD */}
      <div className="w-full max-w-2xl bg-[#FFF3E0] border border-zinc-200 rounded-2xl shadow-sm p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-semibold text-zinc-800">
            Hello Polash,{" "}
            <span className="text-blue-600">Today's Tasks</span>
          </h1>
        </div>

        <TodoInput onAdd={addTodo} />

        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onEdit={editTodo}
          onDelete={deleteTodo}
        />
      </div>
    </main>
  );
}
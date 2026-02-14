"use client";

import { useState, useEffect } from "react";
import { Card } from "./Card";

type TodoItem = {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
  created_at: string;
};

const priorityColors: Record<string, string> = {
  low: "bg-gray-100 text-gray-700",
  medium: "bg-orange-100 text-orange-700",
  high: "bg-red-100 text-red-700",
};

export function TodoCard() {
  const [items, setItems] = useState<TodoItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/todos");
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: title.trim(), priority }),
    });
    if (res.ok) {
      setTitle("");
      setPriority("medium");
      setShowForm(false);
      fetchItems();
    }
  };

  const handleToggle = async (id: string, completed: boolean) => {
    await fetch(`/api/todos/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    fetchItems();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/todos/${id}`, { method: "DELETE" });
    fetchItems();
  };

  return (
    <Card
      title="To-Do List"
      icon={
        <span className="text-blue-600" aria-hidden>
          ✓
        </span>
      }
      action={
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          aria-label="Add to-do"
        >
          +
        </button>
      }
    >
      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : items.length === 0 && !showForm ? (
        <p className="py-4 text-gray-500">No to-dos yet.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-lg bg-gray-50 py-2 px-3"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2">
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => handleToggle(item.id, item.completed)}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600"
                />
                <span
                  className={
                    "text-sm font-medium " +
                    (item.completed ? "text-gray-400 line-through" : "text-gray-800")
                  }
                >
                  {item.title}
                </span>
                <span
                  className={
                    "rounded-full px-2 py-0.5 text-xs " +
                    (priorityColors[item.priority] ?? priorityColors.medium)
                  }
                >
                  {item.priority}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="text-gray-400 hover:text-red-600"
                aria-label="Delete"
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      {showForm && (
        <form onSubmit={handleSubmit} className="mt-3 space-y-2 border-t pt-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="To-do title"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value as "low" | "medium" | "high")
            }
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <div className="flex gap-2">
            <button
              type="submit"
              className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </Card>
  );
}

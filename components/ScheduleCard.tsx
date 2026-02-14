"use client";

import { useState, useEffect } from "react";
import { Card } from "./Card";

type ScheduleItem = {
  id: string;
  title: string;
  scheduled_at: string;
  created_at: string;
};

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function ScheduleCard() {
  const [items, setItems] = useState<ScheduleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/schedule");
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
    const res = await fetch("/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title.trim(),
        scheduledAt: new Date(scheduledAt || Date.now()).toISOString(),
      }),
    });
    if (res.ok) {
      setTitle("");
      setScheduledAt("");
      setShowForm(false);
      fetchItems();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/schedule/${id}`, { method: "DELETE" });
    fetchItems();
  };

  return (
    <Card
      title="Today's Schedule"
      icon={
        <span className="text-orange-500" aria-hidden>
          📅
        </span>
      }
      action={
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          aria-label="Add event"
        >
          +
        </button>
      }
    >
      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : items.length === 0 && !showForm ? (
        <div className="flex flex-col items-center gap-2 py-4 text-gray-500">
          <span className="text-3xl">🕐</span>
          <p>No events scheduled</p>
          <p className="text-sm">Plan your day</p>
        </div>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-2 rounded-lg bg-gray-50 py-2 px-3"
            >
              <span className="text-sm font-medium text-gray-800">
                {formatTime(item.scheduled_at)} — {item.title}
              </span>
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
            placeholder="Event title"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(e) => setScheduledAt(e.target.value)}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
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

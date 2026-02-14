"use client";

import { useState, useEffect } from "react";
import { Card } from "./Card";

type AccomplishmentItem = {
  id: string;
  title: string;
  category: string | null;
  occurred_at: string;
  created_at: string;
};

function formatOccurred(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export function AccomplishmentsCard() {
  const [items, setItems] = useState<AccomplishmentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [occurredAt, setOccurredAt] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/accomplishments");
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
    const res = await fetch("/api/accomplishments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: title.trim(),
        category: category.trim() || null,
        occurredAt,
      }),
    });
    if (res.ok) {
      setTitle("");
      setCategory("");
      setOccurredAt(new Date().toISOString().slice(0, 10));
      setShowForm(false);
      fetchItems();
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/accomplishments/${id}`, { method: "DELETE" });
    fetchItems();
  };

  return (
    <Card
      title="Accomplishments"
      icon={
        <span className="text-amber-600" aria-hidden>
          🏆
        </span>
      }
      action={
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          aria-label="Add accomplishment"
        >
          +
        </button>
      }
    >
      {loading ? (
        <p className="text-gray-500">Loading…</p>
      ) : items.length === 0 && !showForm ? (
        <p className="py-4 text-gray-500">No accomplishments yet.</p>
      ) : (
        <ul className="space-y-3">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-2 rounded-lg bg-gray-50 py-2 px-3"
            >
              <div className="min-w-0 flex-1">
                <span className="mr-1 text-amber-500" aria-hidden>★</span>
                <span className="text-sm font-medium text-gray-800">
                  {item.title}
                </span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {item.category && (
                    <span className="rounded-full bg-purple-100 px-2 py-0.5 text-xs text-purple-700">
                      {item.category}
                    </span>
                  )}
                  <span className="text-xs text-gray-500">
                    {formatOccurred(item.occurred_at)}
                  </span>
                </div>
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
            placeholder="What did you accomplish?"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Category (e.g. personal)"
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="date"
            value={occurredAt}
            onChange={(e) => setOccurredAt(e.target.value)}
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

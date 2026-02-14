"use client";

import { useState, useEffect } from "react";
import { Card } from "./Card";

type MentalNoteItem = {
  id: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export function MentalNotesCard() {
  const [items, setItems] = useState<MentalNoteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState("");

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/mental-notes");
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
    if (!content.trim()) return;
    const res = await fetch("/api/mental-notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: content.trim() }),
    });
    if (res.ok) {
      setContent("");
      setShowForm(false);
      fetchItems();
    }
  };

  const handleUpdate = async (id: string) => {
    if (editContent.trim() === "") return;
    await fetch(`/api/mental-notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: editContent.trim() }),
    });
    setEditingId(null);
    setEditContent("");
    fetchItems();
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/mental-notes/${id}`, { method: "DELETE" });
    fetchItems();
  };

  return (
    <Card
      title="Mental Notes"
      icon={
        <span className="text-orange-500" aria-hidden>
          📝
        </span>
      }
      action={
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          aria-label="Add mental note"
        >
          +
        </button>
      }
    >
      <div className="min-h-[80px] rounded-lg bg-amber-50/80 p-3">
        {loading ? (
          <p className="text-gray-500">Loading…</p>
        ) : items.length === 0 && !showForm ? (
          <p className="py-4 text-gray-500">No mental notes yet.</p>
        ) : (
          <ul className="space-y-2">
            {items.map((item) => (
              <li key={item.id} className="group flex items-start gap-2">
                {editingId === item.id ? (
                  <div className="flex w-full flex-col gap-2">
                    <input
                      type="text"
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full rounded border border-amber-200 bg-white px-2 py-1 text-sm"
                      autoFocus
                    />
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => handleUpdate(item.id)}
                        className="rounded bg-blue-600 px-2 py-1 text-xs text-white hover:bg-blue-700"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditContent("");
                        }}
                        className="rounded border border-gray-300 px-2 py-1 text-xs hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <span className="flex-1 text-sm text-gray-800">
                      {item.content}
                    </span>
                    <span className="flex gap-1 opacity-0 group-hover:opacity-100">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(item.id);
                          setEditContent(item.content);
                        }}
                        className="text-gray-400 hover:text-blue-600"
                        aria-label="Edit"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="text-gray-400 hover:text-red-600"
                        aria-label="Delete"
                      >
                        ×
                      </button>
                    </span>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
        {showForm && (
          <form onSubmit={handleSubmit} className="mt-3 border-t border-amber-200 pt-3">
            <input
              type="text"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="plan Japan trip"
              className="w-full rounded border border-amber-200 bg-white px-3 py-2 text-sm placeholder:text-gray-400"
            />
            <div className="mt-2 flex gap-2">
              <button
                type="submit"
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white hover:bg-blue-700"
              >
                Add
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setContent("");
                }}
                className="rounded border border-gray-300 px-3 py-1.5 text-sm hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </Card>
  );
}

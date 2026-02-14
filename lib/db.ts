import { createClient } from "@/lib/supabase/server";

export type ScheduleRow = {
  id: string;
  title: string;
  scheduled_at: string;
  created_at: string;
};

export type AccomplishmentRow = {
  id: string;
  title: string;
  category: string | null;
  occurred_at: string;
  created_at: string;
};

export type TodoRow = {
  id: string;
  title: string;
  priority: "low" | "medium" | "high";
  completed: boolean;
  created_at: string;
};

export type MentalNoteRow = {
  id: string;
  content: string;
  created_at: string;
  updated_at: string;
};

function todayStartEnd() {
  const start = new Date();
  start.setUTCHours(0, 0, 0, 0);
  const end = new Date();
  end.setUTCHours(23, 59, 59, 999);
  return { start: start.toISOString(), end: end.toISOString() };
}

export async function getScheduleForToday(): Promise<ScheduleRow[]> {
  const supabase = createClient();
  const { start, end } = todayStartEnd();
  const { data, error } = await supabase
    .from("schedule")
    .select("id, title, scheduled_at, created_at")
    .gte("scheduled_at", start)
    .lte("scheduled_at", end)
    .order("scheduled_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as ScheduleRow[];
}

export async function getAllSchedule(): Promise<ScheduleRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("schedule")
    .select("id, title, scheduled_at, created_at")
    .order("scheduled_at", { ascending: true });
  if (error) throw error;
  return (data ?? []) as ScheduleRow[];
}

export async function createSchedule(
  title: string,
  scheduledAt: Date
): Promise<ScheduleRow> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("schedule")
    .insert({ title, scheduled_at: scheduledAt.toISOString() })
    .select("id, title, scheduled_at, created_at")
    .single();
  if (error) throw error;
  return data as ScheduleRow;
}

export async function deleteSchedule(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("schedule").delete().eq("id", id);
  if (error) throw error;
}

export async function getAccomplishments(): Promise<AccomplishmentRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("accomplishments")
    .select("id, title, category, occurred_at, created_at")
    .order("occurred_at", { ascending: false })
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => ({
    ...r,
    occurred_at: String(r.occurred_at),
    created_at: String(r.created_at),
  })) as AccomplishmentRow[];
}

export async function createAccomplishment(
  title: string,
  category: string | null,
  occurredAt: string
): Promise<AccomplishmentRow> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("accomplishments")
    .insert({ title, category, occurred_at: occurredAt })
    .select("id, title, category, occurred_at, created_at")
    .single();
  if (error) throw error;
  return {
    ...data,
    occurred_at: String(data.occurred_at),
    created_at: String(data.created_at),
  } as AccomplishmentRow;
}

export async function deleteAccomplishment(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("accomplishments").delete().eq("id", id);
  if (error) throw error;
}

export async function getTodos(): Promise<TodoRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("todos")
    .select("id, title, priority, completed, created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => ({
    ...r,
    created_at: String(r.created_at),
  })) as TodoRow[];
}

export async function createTodo(
  title: string,
  priority: "low" | "medium" | "high"
): Promise<TodoRow> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("todos")
    .insert({ title, priority })
    .select("id, title, priority, completed, created_at")
    .single();
  if (error) throw error;
  return { ...data, created_at: String(data.created_at) } as TodoRow;
}

export async function updateTodoCompleted(
  id: string,
  completed: boolean
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from("todos")
    .update({ completed })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteTodo(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("todos").delete().eq("id", id);
  if (error) throw error;
}

export async function getMentalNotes(): Promise<MentalNoteRow[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("mental_notes")
    .select("id, content, created_at, updated_at")
    .order("updated_at", { ascending: false });
  if (error) throw error;
  return (data ?? []).map((r) => ({
    ...r,
    created_at: String(r.created_at),
    updated_at: String(r.updated_at),
  })) as MentalNoteRow[];
}

export async function createMentalNote(content: string): Promise<MentalNoteRow> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("mental_notes")
    .insert({ content })
    .select("id, content, created_at, updated_at")
    .single();
  if (error) throw error;
  return {
    ...data,
    created_at: String(data.created_at),
    updated_at: String(data.updated_at),
  } as MentalNoteRow;
}

export async function updateMentalNote(
  id: string,
  content: string
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from("mental_notes")
    .update({ content, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
}

export async function deleteMentalNote(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from("mental_notes").delete().eq("id", id);
  if (error) throw error;
}

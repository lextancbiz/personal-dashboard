import { Header } from "@/components/Header";
import { QuoteCard } from "@/components/QuoteCard";
import { ScheduleCard } from "@/components/ScheduleCard";
import { AccomplishmentsCard } from "@/components/AccomplishmentsCard";
import { TodoCard } from "@/components/TodoCard";
import { MentalNotesCard } from "@/components/MentalNotesCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-4xl">
        <Header />
        <QuoteCard />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <ScheduleCard />
          <AccomplishmentsCard />
          <TodoCard />
          <MentalNotesCard />
        </div>
      </div>
    </main>
  );
}

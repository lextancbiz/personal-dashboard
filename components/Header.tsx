import { getTimeBasedGreeting, getFormattedDate } from "@/lib/greetings";

const userName =
  typeof process.env.NEXT_PUBLIC_USER_NAME === "string" &&
  process.env.NEXT_PUBLIC_USER_NAME.trim() !== ""
    ? process.env.NEXT_PUBLIC_USER_NAME.trim()
    : "Alexis";

export function Header() {
  const greeting = getTimeBasedGreeting();
  const date = getFormattedDate();
  return (
    <header className="mb-6">
      <h1 className="text-2xl font-bold text-blue-700">
        {greeting}, {userName} 👋
      </h1>
      <p className="mt-1 text-lg text-blue-600">{date}</p>
    </header>
  );
}

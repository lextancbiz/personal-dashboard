import { getQuote } from "@/lib/quote";

export async function QuoteCard() {
  const quote = await getQuote();
  return (
    <div className="mb-6 rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
      <div className="relative">
        <span
          className="text-6xl font-serif text-gray-300"
          aria-hidden
        >
          &ldquo;
        </span>
        <blockquote className="-mt-8 pl-8">
          <p className="text-lg text-gray-700">{quote.content}</p>
          <cite className="mt-2 block text-sm not-italic text-gray-500">
            — {quote.author}
          </cite>
        </blockquote>
      </div>
    </div>
  );
}

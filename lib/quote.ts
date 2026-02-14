const FALLBACK_QUOTE = {
  content: "The only way to do great work is to love what you do.",
  author: "Steve Jobs",
};

export type Quote = {
  content: string;
  author: string;
};

export async function getQuote(): Promise<Quote> {
  try {
    const res = await fetch("https://api.quotable.io/random", {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return FALLBACK_QUOTE;
    const data = await res.json();
    return {
      content: data.content ?? FALLBACK_QUOTE.content,
      author: data.author ?? FALLBACK_QUOTE.author,
    };
  } catch {
    return FALLBACK_QUOTE;
  }
}

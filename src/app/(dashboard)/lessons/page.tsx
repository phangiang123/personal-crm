import { listBooks } from "@/lib/actions/books";
import { LessonsClient } from "./lessons-client";

export const dynamic = "force-dynamic";

export default async function LessonsPage() {
  const books = await listBooks();
  return <LessonsClient books={books} />;
}

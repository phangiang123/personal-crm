import { notFound } from "next/navigation";
import { getBook } from "@/lib/actions/books";
import { BookClient } from "./book-client";

export const dynamic = "force-dynamic";

export default async function BookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = await getBook(id);
  if (!book) notFound();

  return (
    <BookClient bookId={book.id} bookTitle={book.title} chapters={book.chapters} />
  );
}

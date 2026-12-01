"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { createBook, deleteBook } from "@/lib/actions/books";
import { inputClass } from "@/components/form-controls";

type BookData = {
  id: string;
  title: string;
  _count: { chapters: number };
};

export function LessonsClient({ books }: { books: BookData[] }) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setError(null);
    startTransition(async () => {
      try {
        await createBook(title);
        setTitle("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Có lỗi xảy ra.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-neutral-900">Bài học</h1>
        <p className="text-sm text-neutral-500">
          Ghi lại đúc kết và chiêm nghiệm sau mỗi chương sách / khóa học
        </p>
      </div>

      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          className={inputClass}
          placeholder="Tên sách / khóa học mới..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
        >
          + Thêm sách
        </button>
      </form>
      {error && <p className="text-sm text-red-600">{error}</p>}

      {books.length === 0 ? (
        <p className="rounded-lg border border-dashed border-neutral-200 px-4 py-10 text-center text-sm text-neutral-400">
          Chưa có sách nào. Thêm sách đầu tiên để bắt đầu ghi chú.
        </p>
      ) : (
        <div className="space-y-2">
          {books.map((book) => (
            <div
              key={book.id}
              className="flex items-center justify-between rounded-lg border border-neutral-200 bg-white p-4 hover:border-neutral-300"
            >
              <Link
                href={`/lessons/${book.id}`}
                className="font-medium text-neutral-900 hover:underline"
              >
                {book.title}
              </Link>
              <div className="flex items-center gap-3">
                <span className="text-xs text-neutral-400">
                  {book._count.chapters} chương
                </span>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => {
                    if (confirm(`Xóa sách "${book.title}" và toàn bộ chương bên trong?`)) {
                      startTransition(() => deleteBook(book.id));
                    }
                  }}
                  className="text-xs font-medium text-neutral-400 hover:text-red-600"
                >
                  Xóa
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

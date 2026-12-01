"use client";

import { useState, useTransition } from "react";
import {
  createChapter,
  updateChapter,
  deleteChapter,
} from "@/lib/actions/books";
import { inputClass } from "@/components/form-controls";

type ChapterData = {
  id: string;
  title: string;
  takeaway: string | null;
  reflection: string | null;
};

function ChapterCard({ chapter }: { chapter: ChapterData }) {
  const [editingTitle, setEditingTitle] = useState(false);
  const [title, setTitle] = useState(chapter.title);
  const [takeaway, setTakeaway] = useState(chapter.takeaway ?? "");
  const [reflection, setReflection] = useState(chapter.reflection ?? "");
  const [saved, setSaved] = useState(false);
  const [pending, startTransition] = useTransition();

  function save() {
    setSaved(false);
    startTransition(async () => {
      await updateChapter(chapter.id, { takeaway, reflection });
      setSaved(true);
    });
  }

  function saveTitle() {
    if (!title.trim()) {
      setTitle(chapter.title);
      setEditingTitle(false);
      return;
    }
    startTransition(async () => {
      await updateChapter(chapter.id, { title });
      setEditingTitle(false);
    });
  }

  return (
    <div
      id={`chapter-${chapter.id}`}
      className="scroll-mt-20 space-y-5 rounded-lg border border-neutral-200 bg-white p-5"
    >
      <div className="flex items-center justify-between gap-3">
        {editingTitle ? (
          <input
            autoFocus
            className={`${inputClass} max-w-md font-medium`}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => e.key === "Enter" && saveTitle()}
          />
        ) : (
          <h2
            className="cursor-text text-base font-semibold text-neutral-900"
            onClick={() => setEditingTitle(true)}
            title="Bấm để sửa tên chương"
          >
            {chapter.title}
          </h2>
        )}
        <button
          type="button"
          disabled={pending}
          onClick={() => {
            if (confirm(`Xóa chương "${chapter.title}"?`)) {
              startTransition(() => deleteChapter(chapter.id));
            }
          }}
          className="shrink-0 text-xs font-medium text-neutral-400 hover:text-red-600"
        >
          Xóa chương
        </button>
      </div>

      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-blue-700">
          <span>✏️</span> 1. Đúc kết *
        </p>
        <p className="text-sm text-neutral-500">
          Bài học bạn học được từ video bài giảng?
        </p>
        <textarea
          className={inputClass}
          rows={4}
          value={takeaway}
          onChange={(e) => setTakeaway(e.target.value)}
          placeholder="Viết ngắn gọn 3-5 ý cốt lõi hoặc góc nhìn mới mà bạn ngộ ra từ video bài giảng hôm nay..."
        />
      </div>

      <div className="space-y-2">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-amber-600">
          <span>👑</span> 2. Chiêm nghiệm *
        </p>
        <p className="text-sm text-neutral-500">
          Chia sẻ suy ngẫm của bạn sau khi liên hệ bài học với trải nghiệm &
          quan sát trong cuộc sống. Bạn sẽ áp dụng ý tưởng này như thế nào?
        </p>
        <textarea
          className={inputClass}
          rows={4}
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          placeholder="Liên hệ với công việc, thói quen hoặc tình huống thực tế của bạn. Bạn sẽ thay đổi điều gì ngay từ hôm nay?..."
        />
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={pending}
          className="rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
        >
          {pending ? "Đang lưu..." : "Lưu"}
        </button>
        {saved && <span className="text-sm text-emerald-600">Đã lưu.</span>}
      </div>
    </div>
  );
}

export function BookClient({
  bookId,
  bookTitle,
  chapters,
}: {
  bookId: string;
  bookTitle: string;
  chapters: ChapterData[];
}) {
  const [newTitle, setNewTitle] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function handleAddChapter(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setError(null);
    startTransition(async () => {
      try {
        await createChapter(bookId, newTitle);
        setNewTitle("");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Có lỗi xảy ra.");
      }
    });
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-semibold text-neutral-900">{bookTitle}</h1>
        <p className="text-sm text-neutral-500">{chapters.length} chương</p>
      </div>

      {chapters.length > 0 && (
        <div className="rounded-lg border border-neutral-200 bg-white p-4">
          <h2 className="mb-2 text-sm font-semibold text-neutral-700">
            Mục lục
          </h2>
          <div className="space-y-1">
            {chapters.map((c, i) => (
              <a
                key={c.id}
                href={`#chapter-${c.id}`}
                className="block truncate rounded px-2 py-1 text-sm text-blue-700 hover:bg-neutral-50 hover:underline"
              >
                {i + 1}. {c.title}
              </a>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleAddChapter} className="flex gap-2">
        <input
          className={inputClass}
          placeholder="Tên chương mới..."
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button
          type="submit"
          disabled={pending}
          className="shrink-0 rounded-md bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800 disabled:opacity-50"
        >
          + Thêm chương
        </button>
      </form>
      {error && <p className="text-sm text-red-600">{error}</p>}

      {chapters.length === 0 ? (
        <p className="rounded-lg border border-dashed border-neutral-200 px-4 py-10 text-center text-sm text-neutral-400">
          Chưa có chương nào. Thêm chương đầu tiên để bắt đầu ghi chú.
        </p>
      ) : (
        <div className="space-y-4">
          {chapters.map((c) => (
            <ChapterCard key={c.id} chapter={c} />
          ))}
        </div>
      )}
    </div>
  );
}

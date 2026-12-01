"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

function toOptional(value: string | undefined) {
  return value && value.trim() !== "" ? value.trim() : null;
}

export async function listBooks() {
  return db.book.findMany({
    orderBy: { createdAt: "desc" },
    include: { _count: { select: { chapters: true } } },
  });
}

export async function createBook(title: string) {
  if (!title.trim()) throw new Error("Tên sách không được để trống.");
  const book = await db.book.create({ data: { title: title.trim() } });
  revalidatePath("/lessons");
  return book;
}

export async function deleteBook(id: string) {
  await db.book.delete({ where: { id } });
  revalidatePath("/lessons");
}

export async function getBook(id: string) {
  return db.book.findUnique({
    where: { id },
    include: { chapters: { orderBy: { order: "asc" } } },
  });
}

export async function createChapter(bookId: string, title: string) {
  if (!title.trim()) throw new Error("Tên chương không được để trống.");
  const count = await db.chapter.count({ where: { bookId } });
  const chapter = await db.chapter.create({
    data: { bookId, title: title.trim(), order: count },
  });
  revalidatePath(`/lessons/${bookId}`);
  return chapter;
}

export async function updateChapter(
  id: string,
  input: { title?: string; takeaway?: string; reflection?: string },
) {
  const chapter = await db.chapter.findUniqueOrThrow({ where: { id } });
  await db.chapter.update({
    where: { id },
    data: {
      ...(input.title !== undefined && { title: input.title.trim() || chapter.title }),
      ...(input.takeaway !== undefined && { takeaway: toOptional(input.takeaway) }),
      ...(input.reflection !== undefined && { reflection: toOptional(input.reflection) }),
    },
  });
  revalidatePath(`/lessons/${chapter.bookId}`);
}

export async function deleteChapter(id: string) {
  const chapter = await db.chapter.findUniqueOrThrow({ where: { id } });
  await db.chapter.delete({ where: { id } });
  revalidatePath(`/lessons/${chapter.bookId}`);
}

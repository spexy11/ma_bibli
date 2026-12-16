"use server";

import { db } from "@/db";
import { bookTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function getBooks() {
  const books = await db.select().from(bookTable);
  return books;
}

export async function getBook(id: string) {
  const book = await db.select().from(bookTable).where(eq(bookTable.id, id));
  return book[0];
}

export async function addBook(form: FormData) {
  const title = String(form.get("title") ?? "").trim();
  const author = String(form.get("author") ?? "").trim();
  const summary = String(form.get("summary") ?? "").trim();
  if (title && author && summary) {
    await db
      .insert(bookTable)
      .values({ title: title, author: author, summary: summary });
    updateTag("books");
    redirect("/");
  }
}

export async function editbook(form: FormData) {
  const id = String(form.get("id"));
  const summary = String(form.get("summary") ?? "").trim();
  if (id && summary) {
    await db.update(bookTable).set({ summary }).where(eq(bookTable.id, id));
    updateTag("books");
    redirect("/");
  }
}
export async function deletebook(id: string) {
  await db.delete(bookTable).where(eq(bookTable.id, id));
  updateTag("books");
}

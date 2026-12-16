import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
export const bookTable = pgTable("Books", {
  id: uuid().defaultRandom().primaryKey(),
  title: text().notNull(),
  author: text().notNull(),
  summary: text().notNull(),
  date: timestamp().defaultNow().notNull(),
});

import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const scans = pgTable('scans', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    url: text().notNull(),
    score: integer().notNull(),
    createdAt: timestamp('created_at', { withTimezone: true}).notNull().defaultNow(),
})


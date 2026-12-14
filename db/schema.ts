import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const scans = pgTable('scans', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    url: text().notNull(),
    score: integer().notNull(),
    createdAt: timestamp('created_at', { withTimezone: true}).notNull().defaultNow(),
})

export const violations = pgTable('violations', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    scanId: integer('scan_id')
      .notNull()
      .references(() => scans.id, { onDelete: 'cascade' }),
    ruleId: text('rule_id').notNull(),
    impact: text(),
    help: text().notNull(),
    helpUrl: text('help_url').notNull(),
    nodeCount: integer('node_count').notNull(),
  });
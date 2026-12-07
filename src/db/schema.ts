import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  subscriptionStatus: text('subscription_status').notNull().default('free'),
  stripeCustomerId: text('stripe_customer_id'),
  stripeSubscriptionId: text('stripe_subscription_id'),
  subscriptionCurrency: text('subscription_currency').default('ZAR'),
  updatedAt: timestamp('updated_at').defaultNow(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const triggerLogs = pgTable('trigger_logs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id)
    .notNull(),
  triggerType: text('trigger_type').notNull(),
  intensity: integer('intensity').notNull(),
  notes: text('notes').notNull().default(''),
  outcome: text('outcome').notNull().default('held'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
  triggerLogs: many(triggerLogs),
}));

export const triggerLogsRelations = relations(triggerLogs, ({ one }) => ({
  user: one(users, {
    fields: [triggerLogs.userId],
    references: [users.id],
  }),
}));

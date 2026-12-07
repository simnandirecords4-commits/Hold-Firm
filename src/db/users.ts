import { desc, eq, and } from 'drizzle-orm';
import { db } from './index.ts';
import { triggerLogs, users } from './schema.ts';

export async function getOrCreateUser(uid: string, email: string) {
  try {
    const result = await db
      .insert(users)
      .values({
        uid,
        email,
        subscriptionStatus: 'free',
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          updatedAt: new Date(),
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Database error in getOrCreateUser:', error);
    throw new Error('Failed to load user profile.', { cause: error });
  }
}

export async function getUserByUid(uid: string) {
  try {
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.uid, uid))
      .limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error('Database error in getUserByUid:', error);
    throw new Error('Failed to retrieve user profile.', { cause: error });
  }
}

export async function updateSubscriptionStatusByUid(params: {
  uid: string;
  subscriptionStatus: 'free' | 'premium';
  stripeCustomerId?: string | null;
  stripeSubscriptionId?: string | null;
  subscriptionCurrency?: string | null;
}) {
  try {
    const result = await db
      .update(users)
      .set({
        subscriptionStatus: params.subscriptionStatus,
        ...(params.stripeCustomerId !== undefined
          ? { stripeCustomerId: params.stripeCustomerId }
          : {}),
        ...(params.stripeSubscriptionId !== undefined
          ? { stripeSubscriptionId: params.stripeSubscriptionId }
          : {}),
        ...(params.subscriptionCurrency !== undefined
          ? { subscriptionCurrency: params.subscriptionCurrency }
          : {}),
        updatedAt: new Date(),
      })
      .where(eq(users.uid, params.uid))
      .returning();

    return result[0] ?? null;
  } catch (error) {
    console.error('Database error in updateSubscriptionStatusByUid:', error);
    throw new Error('Failed to update subscription status.', { cause: error });
  }
}

export async function updateSubscriptionStatusByCustomer(params: {
  stripeCustomerId: string;
  subscriptionStatus: 'free' | 'premium';
  stripeSubscriptionId?: string | null;
}) {
  try {
    const result = await db
      .update(users)
      .set({
        subscriptionStatus: params.subscriptionStatus,
        ...(params.stripeSubscriptionId !== undefined
          ? { stripeSubscriptionId: params.stripeSubscriptionId }
          : {}),
        updatedAt: new Date(),
      })
      .where(eq(users.stripeCustomerId, params.stripeCustomerId))
      .returning();

    return result[0] ?? null;
  } catch (error) {
    console.error(
      'Database error in updateSubscriptionStatusByCustomer:',
      error
    );
    throw new Error('Failed to update subscription status.', { cause: error });
  }
}

export async function listTriggerLogsForUser(userId: number) {
  try {
    return await db
      .select()
      .from(triggerLogs)
      .where(eq(triggerLogs.userId, userId))
      .orderBy(desc(triggerLogs.createdAt))
      .limit(100);
  } catch (error) {
    console.error('Database error in listTriggerLogsForUser:', error);
    throw new Error('Failed to load trigger history.', { cause: error });
  }
}

export async function createTriggerLogForUser(params: {
  userId: number;
  triggerType: string;
  intensity: number;
  notes: string;
  outcome: string;
}) {
  try {
    const result = await db
      .insert(triggerLogs)
      .values({
        userId: params.userId,
        triggerType: params.triggerType,
        intensity: params.intensity,
        notes: params.notes,
        outcome: params.outcome,
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database error in createTriggerLogForUser:', error);
    throw new Error('Failed to save trigger entry.', { cause: error });
  }
}

export async function deleteTriggerLogForUser(logId: number, userId: number) {
  try {
    const result = await db
      .delete(triggerLogs)
      .where(and(eq(triggerLogs.id, logId), eq(triggerLogs.userId, userId)))
      .returning();
    return result[0] ?? null;
  } catch (error) {
    console.error('Database error in deleteTriggerLogForUser:', error);
    throw new Error('Failed to delete trigger entry.', { cause: error });
  }
}

export async function deleteUserAccountById(userId: number) {
  try {
    return await db.transaction(async (tx) => {
      await tx.delete(triggerLogs).where(eq(triggerLogs.userId, userId));
      const deletedUsers = await tx
        .delete(users)
        .where(eq(users.id, userId))
        .returning();
      return deletedUsers[0] ?? null;
    });
  } catch (error) {
    console.error('Database error in deleteUserAccountById:', error);
    throw new Error('Failed to delete account data.', { cause: error });
  }
}

import { db } from '@/db';
import { tasks as tasksTable } from '@/db/schema';
import { Task, Priority, Status } from '@/types/task';
import { eq } from 'drizzle-orm';
import { getSession } from 'next-auth/react';

const getUserId = async () => {
    const session = await getSession();
    return session?.user?.id || null;
}

export const getTasks = async (): Promise<Task[]> => {
    const userId = await getUserId();
    if (!userId) return [];
    const result = await db.select().from(tasksTable).where(eq(tasksTable.user_id, userId));
    return result.map(t => ({
        ...t,
        due_date: t.due_date || undefined,
        due_time: t.due_time || undefined,
        priority: (t.priority || 'orta') as Priority,
        status: (t.status || 'bekliyor') as Status,
        category: t.category || undefined,
        description: t.description || undefined,
        source: (t.source || 'manuel') as 'manuel' | 'ses' | 'email',
        followup_enabled: t.followup_enabled || false,
        created_at: t.created_at.toISOString(),
        updated_at: t.updated_at.toISOString(),
        completed_at: t.completed_at?.toISOString() || undefined
    })) as Task[];
};

export const saveTask = async (task: Task): Promise<void> => {
    const userId = await getUserId();
    if (!userId) throw new Error('User not authenticated');
    
    const taskToSave: any = {
        ...task,
        user_id: userId,
        created_at: new Date(task.created_at),
        updated_at: new Date(task.updated_at),
        completed_at: task.completed_at ? new Date(task.completed_at) : null
    };
    
    // Check if task exists for upsert
    const existing = await db.select().from(tasksTable).where(eq(tasksTable.id, task.id));
    if (existing.length > 0) {
        await db.update(tasksTable).set(taskToSave).where(eq(tasksTable.id, task.id));
    } else {
        await db.insert(tasksTable).values(taskToSave);
    }
};

export const saveTasks = async (tasks: Task[]): Promise<void> => {
    const userId = await getUserId();
    if (!userId) throw new Error('User not authenticated');
    
    for (const task of tasks) {
        await saveTask(task);
    }
};

export const deleteTask = async (taskId: string): Promise<void> => {
    const userId = await getUserId();
    if (!userId) throw new Error('User not authenticated');
    await db.delete(tasksTable).where(eq(tasksTable.id, taskId));
};

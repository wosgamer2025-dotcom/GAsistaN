import { db } from '@/db';
import { notes as notesTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getSession } from 'next-auth/react';

const getUserId = async () => {
    const session = await getSession();
    return session?.user?.id || null;
}

export const getNotes = async () => {
    const userId = await getUserId();
    if (!userId) return [];
    return await db.select().from(notesTable).where(eq(notesTable.user_id, userId));
};

export const saveNote = async (note: any) => {
    const userId = await getUserId();
    if (!userId) throw new Error('User not authenticated');
    // Upsert logic
    await db.insert(notesTable).values({ ...note, user_id: userId }).onConflictDoUpdate({ target: notesTable.id, set: { ...note, updated_at: new Date() } });
};

export const deleteNote = async (noteId: string) => {
    await db.delete(notesTable).where(eq(notesTable.id, noteId));
}

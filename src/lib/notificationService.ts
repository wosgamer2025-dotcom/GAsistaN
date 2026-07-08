import { db } from '@/db';
import { notifications as notificationsTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { getSession } from 'next-auth/react';
import { Notification } from '@/types/notification';

const getUserId = async () => {
    const session = await getSession();
    return session?.user?.id || null;
}

export const getNotificationHistory = async (): Promise<Notification[]> => {
    const userId = await getUserId();
    if (!userId) return [];
    const result = await db.select().from(notificationsTable).where(eq(notificationsTable.user_id, userId)).orderBy(notificationsTable.created_at);
    return result as Notification[];
};

export const sendNotification = async (notification: Partial<Notification>) => {
    const userId = await getUserId();
    if (!userId) throw new Error('User not authenticated');
    await db.insert(notificationsTable).values({ 
        id: crypto.randomUUID(),
        user_id: userId,
        title: notification.title!,
        body: notification.body || null,
        type: notification.type || 'info',
        read: false
    });
}

export const toggleNotificationReadStatus = async (id: string) => {
    // This is a simplified version. A real app would get the current status first.
    const current = await db.select({ read: notificationsTable.read }).from(notificationsTable).where(eq(notificationsTable.id, id));
    if (current.length > 0) {
        await db.update(notificationsTable).set({ read: !current[0].read }).where(eq(notificationsTable.id, id));
    }
}

export const deleteNotification = async (id: string) => {
    await db.delete(notificationsTable).where(eq(notificationsTable.id, id));
}

export const filterNotifications = (notifications: any[], filter: string, searchTerm: string) => {
    return notifications.filter(n => {
        const matchesFilter = filter === 'all' || (filter === 'read' && n.read) || (filter === 'unread' && !n.read);
        const matchesSearch = searchTerm === '' || n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.body.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    });
}

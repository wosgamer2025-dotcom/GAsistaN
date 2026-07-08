export interface Notification {
    id: string;
    user_id: string;
    title: string;
    body: string | null;
    read: boolean | null;
    type: string | null;
    created_at: Date;
}

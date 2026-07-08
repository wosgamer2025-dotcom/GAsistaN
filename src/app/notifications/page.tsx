"use client";
import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';
import { EmptyState } from '@/ui/EmptyState';
import { getNotificationHistory, toggleNotificationReadStatus, deleteNotification, filterNotifications } from '@/lib/notificationService';
import { Bell, Search, Trash2, CheckCheck, Eye, Calendar, Clock, Inbox, Filter } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { Notification } from '@/types/notification';

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('all');

    const fetchNotifications = async () => {
        setLoading(true);
        const data = await getNotificationHistory();
        setNotifications(data);
        setLoading(false);
    }

    useEffect(() => {
        fetchNotifications();
    }, []);

    const filteredNotifications = useMemo(() => {
        return filterNotifications(notifications, filter, searchTerm);
    }, [notifications, filter, searchTerm]);

    const handleToggleRead = async (id: string) => {
        await toggleNotificationReadStatus(id);
        await fetchNotifications();
        toast.success('Bildirim durumu güncellendi.');
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Bu bildirimi silmek istediğinizden emin misiniz?')) {
            await deleteNotification(id);
            await fetchNotifications();
            toast.success('Bildirim silindi.');
        }
    };

    return (
        <div className="p-4 sm:p-8 max-w-4xl mx-auto space-y-6">
            <header>
                <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                    <Bell className="text-primary" size={32}/> Bildirimler
                </h1>
                <p className="text-muted-foreground text-sm">Tüm güncellemeleriniz ve hatırlatıcılarınız burada.</p>
            </header>

            <div className="flex gap-2 items-center sticky top-4 bg-background/80 backdrop-blur-sm p-2 rounded-xl z-10">
                <Input 
                    placeholder="Bildirimlerde ara..." 
                    value={searchTerm} 
                    onChange={e => setSearchTerm(e.target.value)} 
                    icon={<Search size={18} />}
                />
                <Button variant="outline" className="gap-2">
                    <Filter size={16}/> Filtrele
                </Button>
            </div>

            <Card>
                <CardContent className="p-0">
                    {loading ? <div className='p-16 text-center'>Yükleniyor...</div> : filteredNotifications.length === 0 ? (
                        <div className="p-16 text-center">
                            <EmptyState icon={<Inbox size={48} />} title="Bildirim Bulunamadı" description="Filtrelerinize uygun bir bildirim yok." />
                        </div>
                    ) : (
                        <ul className="divide-y divide-border">
                            {filteredNotifications.map(notif => (
                                <li key={notif.id} className={cn("p-4 flex items-start gap-4 hover:bg-muted/50 transition-colors", !notif.read && "bg-primary/5")}>
                                    <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center shrink-0 mt-1">
                                        {notif.type === 'task' ? <Calendar size={20} /> : <Clock size={20} />}
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-semibold">{notif.title}</p>
                                        <p className="text-sm text-muted-foreground">{notif.body}</p>
                                        <p className="text-[10px] text-muted-foreground mt-2">{new Date(notif.created_at).toLocaleString('tr-TR')}</p>
                                    </div>
                                    <div className="flex gap-1">
                                        <Button size="icon" variant="ghost" onClick={() => handleToggleRead(notif.id)} title={notif.read ? "Okunmadı olarak işaretle" : "Okundu olarak işaretle"}>
                                            {notif.read ? <Eye size={18}/> : <CheckCheck size={18}/>}
                                        </Button>
                                        <Button size="icon" variant="ghost" onClick={() => handleDelete(notif.id)} className="text-destructive">
                                            <Trash2 size={18}/>
                                        </Button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}

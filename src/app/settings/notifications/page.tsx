"use client";
import { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';
import { toast } from 'sonner';


export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState({
    followup: true,
    overdue: true,
    calendar: true,
    reminders: true, 
    followupTasks: true 
  });

  useEffect(() => {
    get('notifSettings').then(s => s && setSettings(s));
  }, []);

  const toggleSetting = async (key: keyof typeof settings) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    setSettings(newSettings);
    await set('notifSettings', newSettings);
    toast.success('Bildirim ayarları güncellendi.');
  };

  return (
    <div className="p-8">
      <Card>
        <CardHeader><CardTitle>Bildirim Ayarları</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {Object.entries(settings).map(([key, value]) => (
            <div key={key} className="flex justify-between items-center">
                <span>{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                <Button onClick={() => toggleSetting(key as any)}>{value ? 'Açık' : 'Kapalı'}</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}





















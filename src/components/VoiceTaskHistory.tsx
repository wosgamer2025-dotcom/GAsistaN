import React, { useEffect, useState } from 'react';
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';
import { Task } from '@/types/task';
import { Card, CardContent, CardHeader, CardTitle } from '@/ui/Card';
import { Button } from '@/ui/Button';

export const VoiceTaskHistory = () => {
  const [voiceTasks, setVoiceTasks] = useState<Task[]>([]);

  const fetchTasks = async () => {
    const tasks = await getTasks() || [];
    setVoiceTasks(
      tasks
        .filter(t => t.source === 'ses')
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 5) // Son 5 görev
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => {
        fetchTasks();
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleDelete = async (id: string) => {
    const allTasks = await getTasks() || [];
    const updatedTasks = allTasks.filter(t => t.id !== id);
    await saveTasks( updatedTasks);
    fetchTasks();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Son Sesli Görevler</CardTitle>
      </CardHeader>
      <CardContent>
        {voiceTasks.length === 0 ? (
          <p className="text-sm text-muted-foreground">Henüz sesli görev eklenmedi.</p>
        ) : (
          <ul className="space-y-2">
            {voiceTasks.map(task => (
              <li key={task.id} className="text-sm border-b pb-1 flex justify-between items-center">
                <span>{task.title}</span>
                <Button variant="ghost" size="sm" onClick={() => handleDelete(task.id)}>Sil</Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
};



















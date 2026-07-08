import { Task } from '@/types/task';

export const createGoogleCalendarEvent = async (task: Task, accessToken: string) => {
  if (!accessToken) return null;

  const event = {
    summary: task.title,
    description: task.description,
    start: {
      dateTime: task.due_date ? `${task.due_date}T${task.due_time || '09:00'}:00Z` : new Date().toISOString(),
      timeZone: 'UTC',
    },
    end: {
      dateTime: task.due_date ? `${task.due_date}T${task.due_time ? addHour(task.due_time) : '10:00'}:00Z` : new Date().toISOString(),
      timeZone: 'UTC',
    },
  };

  try {
    const response = await fetch('https://www.googleapis.com/calendar/v3/calendars/primary/events', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    });

    if (!response.ok) {
      throw new Error('Takvim etkinliği oluşturulamadı.');
    }

    return await response.json();
  } catch (error) {
    console.error('Google Calendar Error:', error);
    return null;
  }
};

const addHour = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return `${String((h + 1) % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
};

export type Priority = 'düşük' | 'orta' | 'yüksek';
export type Status = 'bekliyor' | 'devam-ediyor' | 'tamamlandı' | 'ertelendi' | 'gecikmiş' | 'iptal-edildi';

export interface Taskfollowup {
  id: string;
  task_id: string;
  followup_time: string;
  question: string;
  response?: 'evet' | 'hayır' | 'ertele' | 'iptal';
  created_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  description?: string;
  due_date?: string;
  due_time?: string;
  priority: Priority;
  status: Status;
  category?: string;
  tags?: string[];
  source: 'manuel' | 'ses' | 'e-posta' | 'takvim';
  created_at: string;
  updated_at: string;
  deleted_at?: string;
  reminder?: string;
  reminders?: { id: string; time: string; sent: boolean; failed?: boolean }[];
  reminder_history?: { id: string; time: string; status: string }[];
  recurrence?: string;
  estimated_duration?: number;
  calendar_event_id?: string;
  followup_enabled: boolean;
  followups?: Taskfollowup[];
  metadata?: Record<string, any>;
  activity_history?: { date: string, action: string }[];
  notes?: string;
  attachments?: string[];
  subtasks?: { id: string; title: string; status: boolean }[];
  checklist?: { id: string; title: string; status: boolean }[];
  progress_percentage?: number;
  related_task_ids?: string[];
  associated_note_ids?: string[];
  associated_file_ids?: string[];
  location_id?: string;
  location_trigger?: 'varış' | 'ayrılış';
  completed_at?: string;
  completed_by?: string;
  defer_count?: number;
}



















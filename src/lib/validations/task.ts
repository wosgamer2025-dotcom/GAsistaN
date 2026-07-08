import { z } from 'zod';

export const taskSchema = z.object({
  title: z.string().min(1, "Başlık zorunludur"),
  description: z.string().optional(),
  due_date: z.string().optional(),
  due_time: z.string().optional(),
  priority: z.enum(['düşük', 'orta', 'yüksek']),
  status: z.enum(['bekliyor', 'devam-ediyor', 'tamamlandı', 'ertelendi', 'gecikmiş', 'iptal-edildi']),
  category: z.string().optional(),
  tags: z.array(z.string()).optional(),
  reminder: z.string().optional(),
});






















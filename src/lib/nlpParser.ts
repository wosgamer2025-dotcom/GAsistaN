import { Priority } from '@/types/task';

// Yardımcı fonksiyonlar: Basit tarih/saat doğrulaması
const isValidDate = (dateStr: string) => !isNaN(Date.parse(dateStr.split('.').reverse().join('-')));
const isValidTime = (timeStr: string) => /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/.test(timeStr);

export const parseTaskInput = (input: string) => {
  
  let priority: Priority = 'orta';
  if (input.match(/(acil|önemli|kritik)/gi)) priority = 'yüksek';
  if (input.match(/(düşük|rahat|sonra)/gi)) priority = 'düşük';

  
  const title = input.replace(/(acil|önemli|kritik|düşük|rahat|sonra|yarın|sabah|öğlen|akşam|gece|\d{2}\.\d{2}\.\d{4}|\d{2}:\d{2})/gi, '').trim();

  // Basit relative tarih
  let due_date = undefined;
  if (input.includes('yarın')) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    due_date = tomorrow.toLocaleDateString('tr-TR');
  }

  
  let due_time = undefined;
  if (input.includes('sabah')) due_time = '09:00';
  if (input.includes('öğlen')) due_time = '13:00';
  if (input.includes('akşam')) due_time = '19:00';
  if (input.includes('gece')) due_time = '23:00';

  const dateMatch = input.match(/(\d{2}\.\d{2}\.\d{4})/);
  const timeMatch = input.match(/(\d{2}:\d{2})/);

  if (!due_date) due_date = dateMatch ? dateMatch[0] : undefined;
  if (due_date && !isValidDate(due_date)) due_date = undefined;

  if (!due_time) due_time = timeMatch ? timeMatch[0] : undefined;
  if (due_time && !isValidTime(due_time)) due_time = undefined;

  return {
    title: title || 'Yeni Görev',
    priority,
    due_date,
    due_time,
  };
};























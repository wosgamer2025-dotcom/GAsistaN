export interface NoteVersion {
  id: string;
  content: string;
  timestamp: string;
}

export interface Note {
  id: string;
  user_id: string;
  content: string;
  category?: string;
  tags?: string[];
  visual_assets?: string[]; 
  history?: { date: string, action: string }[]; 
  versions?: NoteVersion[]; 
  is_archived?: boolean; 
  is_favorite?: boolean; 
  associated_file_ids?: string[]; 
  created_at: string;
  updated_at: string;
}



















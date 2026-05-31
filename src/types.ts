export interface Note {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  uploadedBy: string;
  fileUrl: string;
  downloads: number;
  createdAt: string;
  description?: string;
  tags?: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
  uploadedNotesCount: number;
}

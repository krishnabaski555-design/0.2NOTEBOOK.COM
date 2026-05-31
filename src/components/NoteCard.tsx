import { Download, FileText, Clock, User } from 'lucide-react';
import { Note } from '../types';

export default function NoteCard({ note }: { note: Note }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
      <div className="p-5 flex-1">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
            {note.subject}
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
            {note.classLevel}
          </span>
        </div>
        
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2" title={note.title}>
          {note.title}
        </h3>
        
        <p className="text-sm text-gray-500 mb-4 line-clamp-2">
          {note.description || 'No description provided.'}
        </p>

        <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
          <div className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            <span className="truncate max-w-[100px]">{note.uploadedBy}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date(note.createdAt).toLocaleDateString()}</span>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-50 px-5 py-3 border-t border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Download className="w-4 h-4" />
          <span>{note.downloads}</span>
        </div>
        
        <button 
          className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          onClick={() => alert(`Starting download for ${note.title}...`)}
        >
          <FileText className="w-4 h-4" />
          Download
        </button>
      </div>
    </div>
  );
}

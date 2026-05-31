import { useMemo } from 'react';
import { Navigate } from 'react-router-dom';
import { Download, Upload, FileText, UserCircle } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import NoteCard from '../components/NoteCard';

export default function Dashboard() {
  const { user, notes } = useAppContext();

  if (!user) {
    return <Navigate to="/auth?mode=login" replace />;
  }

  const myNotes = useMemo(() => {
    return notes.filter(note => note.uploadedBy === user.name);
  }, [notes, user.name]);

  const totalDownloads = useMemo(() => {
    return myNotes.reduce((acc, note) => acc + note.downloads, 0);
  }, [myNotes]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">User Dashboard</h1>
        <p className="text-gray-500 mt-1">Manage your profile and track your contributed resources.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex items-center">
          <div className="bg-blue-50 p-4 rounded-full mr-5">
            <UserCircle className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Welcome back,</p>
            <p className="text-xl font-bold text-gray-900">{user.name}</p>
            <span className="inline-flex mt-1 items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800 uppercase tracking-wide">
              {user.role}
            </span>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col justify-center">
           <div className="flex items-center gap-3 mb-2">
             <FileText className="w-5 h-5 text-gray-400" />
             <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Uploads</h3>
           </div>
           <p className="text-3xl font-bold text-gray-900">{myNotes.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col justify-center">
           <div className="flex items-center gap-3 mb-2">
             <Download className="w-5 h-5 text-gray-400" />
             <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide">Total Downloads</h3>
           </div>
           <p className="text-3xl font-bold text-gray-900">{totalDownloads}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mt-8">
         <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
           <h2 className="text-lg font-medium text-gray-900">My Uploaded Notes</h2>
         </div>
         
         <div className="p-6 bg-gray-50/50">
           {myNotes.length > 0 ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               {myNotes.map(note => (
                 <NoteCard key={note.id} note={note} />
               ))}
             </div>
           ) : (
             <div className="text-center py-12">
               <Upload className="mx-auto h-12 w-12 text-gray-300 mb-4" />
               <h3 className="text-base font-medium text-gray-900 mb-1">No uploads yet</h3>
               <p className="text-sm text-gray-500">You haven't shared any notes with the community yet.</p>
             </div>
           )}
         </div>
      </div>
    </div>
  );
}

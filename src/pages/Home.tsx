import { Link } from 'react-router-dom';
import { 
  Search, Upload, Library, ArrowRight, BookOpen,
  Atom, FlaskConical, Calculator, Dna, Code, 
  BookA, Landmark, Globe, TrendingUp, Briefcase 
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const getSubjectStyles = (subject: string) => {
  switch (subject) {
    case 'Physics': return { icon: <Atom className="w-6 h-6" />, bgClass: 'bg-purple-50', textClass: 'text-purple-600', hoverClass: 'group-hover:bg-purple-100', borderHoverClass: 'hover:border-purple-300' };
    case 'Chemistry': return { icon: <FlaskConical className="w-6 h-6" />, bgClass: 'bg-emerald-50', textClass: 'text-emerald-600', hoverClass: 'group-hover:bg-emerald-100', borderHoverClass: 'hover:border-emerald-300' };
    case 'Mathematics': return { icon: <Calculator className="w-6 h-6" />, bgClass: 'bg-blue-50', textClass: 'text-blue-600', hoverClass: 'group-hover:bg-blue-100', borderHoverClass: 'hover:border-blue-300' };
    case 'Biology': return { icon: <Dna className="w-6 h-6" />, bgClass: 'bg-green-50', textClass: 'text-green-600', hoverClass: 'group-hover:bg-green-100', borderHoverClass: 'hover:border-green-300' };
    case 'Computer Science': return { icon: <Code className="w-6 h-6" />, bgClass: 'bg-indigo-50', textClass: 'text-indigo-600', hoverClass: 'group-hover:bg-indigo-100', borderHoverClass: 'hover:border-indigo-300' };
    case 'English': return { icon: <BookA className="w-6 h-6" />, bgClass: 'bg-rose-50', textClass: 'text-rose-600', hoverClass: 'group-hover:bg-rose-100', borderHoverClass: 'hover:border-rose-300' };
    case 'History': return { icon: <Landmark className="w-6 h-6" />, bgClass: 'bg-amber-50', textClass: 'text-amber-600', hoverClass: 'group-hover:bg-amber-100', borderHoverClass: 'hover:border-amber-300' };
    case 'Geography': return { icon: <Globe className="w-6 h-6" />, bgClass: 'bg-teal-50', textClass: 'text-teal-600', hoverClass: 'group-hover:bg-teal-100', borderHoverClass: 'hover:border-teal-300' };
    case 'Economics': return { icon: <TrendingUp className="w-6 h-6" />, bgClass: 'bg-cyan-50', textClass: 'text-cyan-600', hoverClass: 'group-hover:bg-cyan-100', borderHoverClass: 'hover:border-cyan-300' };
    case 'Business Studies': return { icon: <Briefcase className="w-6 h-6" />, bgClass: 'bg-orange-50', textClass: 'text-orange-600', hoverClass: 'group-hover:bg-orange-100', borderHoverClass: 'hover:border-orange-300' };
    default: return { icon: <BookOpen className="w-6 h-6" />, bgClass: 'bg-gray-50', textClass: 'text-gray-600', hoverClass: 'group-hover:bg-gray-100', borderHoverClass: 'hover:border-gray-300' };
  }
};
import NoteCard from '../components/NoteCard';
import { SUBJECTS } from '../data';

export default function Home() {
  const { notes, user } = useAppContext();
  
  // Show only top 3 latest notes
  const latestNotes = [...notes].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 3);
  
  // Display all subjects
  const displaySubjects = SUBJECTS;

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="text-center max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Study Smarter with <span className="text-blue-600">0.2 Notebook</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Upload, share, and access high-quality study notes for free. Join our community of students and teachers to accelerate your learning.
        </p>
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            to="/notes"
            className="inline-flex items-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition"
          >
            <Library className="w-5 h-5" />
            Browse Notes
          </Link>
          <Link
            to={user ? "/upload" : "/auth?mode=login&returnTo=/upload"}
            className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition"
          >
            <Upload className="w-5 h-5 text-gray-500" />
            Upload Notes
          </Link>
        </div>
      </section>

      {/* Popular Subjects */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Popular Subjects</h2>
          <Link to="/notes" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View all subjects <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {displaySubjects.map(subject => {
            const styles = getSubjectStyles(subject);
            return (
            <Link
              key={subject}
              to={`/notes?subject=${encodeURIComponent(subject)}`}
              className={`bg-white border border-gray-200 rounded-xl p-4 text-center ${styles.borderHoverClass} hover:shadow-sm transition group`}
            >
              <div className={`w-12 h-12 ${styles.bgClass} ${styles.textClass} rounded-full flex items-center justify-center mx-auto mb-3 ${styles.hoverClass} transition`}>
                {styles.icon}
              </div>
              <span className="font-medium text-gray-900 text-sm block">{subject}</span>
            </Link>
          )})}
        </div>
      </section>

      {/* Latest Notes */}
      <section>
         <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Latest Notes</h2>
          <Link to="/notes" className="text-sm font-medium text-blue-600 hover:text-blue-700 flex items-center gap-1">
            View library <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        {latestNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-gray-300">
            <p className="text-gray-500 text-lg">No notes available yet.</p>
          </div>
        )}
      </section>
    </div>
  );
}

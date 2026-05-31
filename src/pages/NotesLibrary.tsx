import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import NoteCard from '../components/NoteCard';
import { SUBJECTS, CLASS_LEVELS } from '../data';

export default function NotesLibrary() {
  const { notes } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const initialSubject = searchParams.get('subject') || '';
  const initialClass = searchParams.get('class') || '';
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedSubject, setSelectedSubject] = useState(initialSubject);
  const [selectedClass, setSelectedClass] = useState(initialClass);

  // Filter notes
  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const matchesQuery = note.title.toLowerCase().includes(query.toLowerCase()) || 
                           note.description?.toLowerCase().includes(query.toLowerCase());
      const matchesSubject = selectedSubject ? note.subject === selectedSubject : true;
      const matchesClass = selectedClass ? note.classLevel === selectedClass : true;
      return matchesQuery && matchesSubject && matchesClass;
    });
  }, [notes, query, selectedSubject, selectedClass]);

  // Update URL params when filters change simply without re-rendering the whole page loop
  const handleFilterChange = (type: 'subject' | 'class', value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(type, value);
    } else {
      newParams.delete(type);
    }
    setSearchParams(newParams);
    
    if (type === 'subject') setSelectedSubject(value);
    if (type === 'class') setSelectedClass(value);
  };

  const clearFilters = () => {
    setQuery('');
    setSelectedSubject('');
    setSelectedClass('');
    setSearchParams(new URLSearchParams());
  };

  const hasActiveFilters = query || selectedSubject || selectedClass;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notes Library</h1>
          <p className="text-gray-500 mt-1">Browse and download high-quality study materials.</p>
        </div>
      </div>

      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search notes by title or keywords..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            />
          </div>
          
          <div className="flex gap-4">
            <select
              value={selectedSubject}
              onChange={(e) => handleFilterChange('subject', e.target.value)}
              className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">All Subjects</option>
              {SUBJECTS.map(subj => (
                <option key={subj} value={subj}>{subj}</option>
              ))}
            </select>
            
            <select
              value={selectedClass}
              onChange={(e) => handleFilterChange('class', e.target.value)}
              className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="">All Classes</option>
              {CLASS_LEVELS.map(level => (
                <option key={level} value={level}>{level}</option>
              ))}
            </select>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-sm text-gray-500 flex items-center gap-1">
              <Filter className="w-4 h-4" /> Active Filters:
            </span>
            {selectedSubject && (
               <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                 Subject: {selectedSubject}
                 <button onClick={() => handleFilterChange('subject', '')} className="hover:text-blue-900"><X className="w-3 h-3"/></button>
               </span>
            )}
            {selectedClass && (
               <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                 Class: {selectedClass}
                 <button onClick={() => handleFilterChange('class', '')} className="hover:text-purple-900"><X className="w-3 h-3"/></button>
               </span>
            )}
            <button 
              onClick={clearFilters}
              className="text-sm text-blue-600 hover:text-blue-700 ml-auto font-medium"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      <div className="pt-4">
        <p className="text-sm text-gray-500 mb-4">Showing {filteredNotes.length} result{filteredNotes.length !== 1 ? 's' : ''}</p>
        
        {filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNotes.map(note => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-dashed border-gray-300">
            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">No notes found</h3>
            <p className="text-gray-500 mt-1 max-w-sm mx-auto">
              We couldn't find any notes matching your current filters. Try adjusting your search criteria.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

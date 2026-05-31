import React, { createContext, useContext, useState, useEffect } from 'react';
import { Note, User } from '../types';
import { MOCK_NOTES, MOCK_USER } from '../data';

interface AppContextType {
  notes: Note[];
  user: User | null;
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'downloads'>) => void;
  login: () => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [notes, setNotes] = useState<Note[]>(MOCK_NOTES);
  const [user, setUser] = useState<User | null>(MOCK_USER); // Mocked as logged in by default for prototype

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'downloads'>) => {
    const newNote: Note = {
      ...noteData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString().split('T')[0],
      downloads: 0,
      uploadedBy: user?.name || 'Anonymous'
    };
    setNotes([newNote, ...notes]);
  };

  const login = () => {
    setUser(MOCK_USER);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AppContext.Provider value={{ notes, user, addNote, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}

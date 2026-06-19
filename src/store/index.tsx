import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Work, Message } from '@/types';
import { mockUsers, mockWorks, mockMessages, currentUser as defaultUser } from '@/data/mock';

interface AppState {
  currentUser: User;
  setCurrentUser: (user: User) => void;
  works: Work[];
  setWorks: React.Dispatch<React.SetStateAction<Work[]>>;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  toggleRole: () => void;
  getWorkById: (id: string) => Work | undefined;
  updateWork: (id: string, updates: Partial<Work>) => void;
  updatePage: (workId: string, pageId: string, updates: Partial<Work['pages'][0]>) => void;
  markMessageRead: (id: string) => void;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(defaultUser);
  const [works, setWorks] = useState<Work[]>(mockWorks);
  const [messages, setMessages] = useState<Message[]>(mockMessages);

  const toggleRole = () => {
    const nextRole = currentUser.role === 'editor' ? 'outsourcer' : 'editor';
    const targetUser = mockUsers.find(u => u.role === nextRole) || mockUsers[0];
    setCurrentUser(targetUser);
  };

  const getWorkById = (id: string) => works.find(w => w.id === id);

  const updateWork = (id: string, updates: Partial<Work>) => {
    setWorks(prev => prev.map(w => w.id === id ? { ...w, ...updates } : w));
  };

  const updatePage = (workId: string, pageId: string, updates: Partial<Work['pages'][0]>) => {
    setWorks(prev => prev.map(w => {
      if (w.id !== workId) return w;
      return {
        ...w,
        pages: w.pages.map(p => p.id === pageId ? { ...p, ...updates } : p)
      };
    }));
  };

  const markMessageRead = (id: string) => {
    setMessages(prev => prev.map(m => m.id === id ? { ...m, read: true } : m));
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      setCurrentUser,
      works,
      setWorks,
      messages,
      setMessages,
      toggleRole,
      getWorkById,
      updateWork,
      updatePage,
      markMessageRead
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

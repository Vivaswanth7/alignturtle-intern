import React, { createContext, useContext, useEffect, useState } from 'react';
import { ClassItem, Level, UserProfile } from '../types';
import { fetchClasses, simulateBooking } from '../api/mockApi';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

type Filters = { level?: Level | 'All'; instructor?: string };

type AppContextValue = {
  classes: ClassItem[];
  loading: boolean;
  filters: Filters;
  setLevelFilter: (level?: Level | 'All') => void;
  setInstructorFilter: (instructor?: string) => void;
  clearFilters: () => void;
  quickBook: (classId: string) => Promise<void>;
  profile: UserProfile | null;
  saveProfile: (p: UserProfile) => Promise<void>;
};

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState<Filters>({ level: 'All' });
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const data = await fetchClasses();
        if (!mounted) return;
        setClasses(data);
      } catch (e) {
        console.warn('fetchClasses failed', e);
      } finally {
        if (mounted) setLoading(false);
      }
    })();

    // load profile
    (async () => {
      try {
        const raw = await AsyncStorage.getItem('@profile');
        if (raw) setProfile(JSON.parse(raw));
        else {
          setProfile({ name: 'Guest', mobile: '+91-99999', credits: 5, city: 'Unknown', joinedDate: new Date().toISOString() });
        }
      } catch (e) {
        console.warn('profile load failed', e);
      }
    })();

    return () => {
      mounted = false;
    };
  }, []);

  const setLevelFilter = (level?: Level | 'All') => setFilters(f => ({ ...f, level }));
  const setInstructorFilter = (instructor?: string) => setFilters(f => ({ ...f, instructor }));
  const clearFilters = () => setFilters({ level: 'All' });

  async function quickBook(classId: string) {
    // optimistic update
    setClasses(prev => prev.map(c => (c.id === classId ? { ...c, isBooked: true } : c)));
    try {
      await simulateBooking(classId);
      // success - nothing else
    } catch (err) {
      // rollback and notify
      setClasses(prev => prev.map(c => (c.id === classId ? { ...c, isBooked: false } : c)));
      Alert.alert('Booking failed', 'Could not book class. Please try again.');
    }
  }

  async function saveProfile(p: UserProfile) {
    try {
      await AsyncStorage.setItem('@profile', JSON.stringify(p));
      setProfile(p);
    } catch (e) {
      console.warn('saveProfile failed', e);
    }
  }

  const value: AppContextValue = {
    classes,
    loading,
    filters,
    setLevelFilter,
    setInstructorFilter,
    clearFilters,
    quickBook,
    profile,
    saveProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

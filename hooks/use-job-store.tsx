import { useState, createContext, useContext, ReactNode } from 'react';

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  source: 'LinkedIn' | 'Indeed' | 'Internshala';
  link: string;
  salary?: string;
  postedDate: string;
  description: string;
};

export type Preferences = {
  title: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Part-time' | 'Contract' | 'Remote';
  experience: 'Entry' | 'Mid' | 'Senior' | 'Any';
};

interface JobStore {
  jobs: Job[];
  preferences: Preferences;
  loading: boolean;
  setPreferences: (prefs: Partial<Preferences>) => void;
  setJobs: (jobs: Job[]) => void;
  setLoading: (loading: boolean) => void;
}

const JobStoreContext = createContext<JobStore | undefined>(undefined);

export function JobStoreProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [preferences, _setPreferences] = useState<Preferences>({
    title: '',
    location: '',
    type: 'Full-time',
    experience: 'Any',
  });

  const setPreferences = (prefs: Partial<Preferences>) => {
    _setPreferences((prev) => ({ ...prev, ...prefs }));
  };

  return (
    <JobStoreContext.Provider value={{ jobs, preferences, loading, setPreferences, setJobs, setLoading }}>
      {children}
    </JobStoreContext.Provider>
  );
}

export function useJobStore() {
  const context = useContext(JobStoreContext);
  if (!context) {
    throw new Error('useJobStore must be used within a JobStoreProvider');
  }
  return context;
}

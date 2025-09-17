export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export interface ClassItem {
  id: string;
  name: string;
  level: Level;
  instructor: string;
  center: string;
  isBooked?: boolean;
}

export interface UserProfile {
  name: string;
  mobile: string;
  credits: number;
  city?: string;
  joinedDate?: string;
}

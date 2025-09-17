import { ClassItem } from '../types';

export const mockClasses: ClassItem[] = [
  { id: 'c1', name: 'Morning Yoga Flow', level: 'Beginner', instructor: 'Anya', center: 'Green Park' },
  { id: 'c2', name: 'HIIT Express', level: 'Advanced', instructor: 'Ravi', center: 'City Gym' },
  { id: 'c3', name: 'Pilates Basics', level: 'Beginner', instructor: 'Sam', center: 'Studio 5' },
  { id: 'c4', name: 'Core Strength', level: 'Intermediate', instructor: 'Anya', center: 'Green Park' },
  { id: 'c5', name: 'Evening Vinyasa', level: 'Intermediate', instructor: 'Maya', center: 'Sunset Hall' },
  { id: 'c6', name: 'Boxing Fundamentals', level: 'Advanced', instructor: 'Ravi', center: 'City Gym' },
  { id: 'c7', name: 'Stretch & Recover', level: 'Beginner', instructor: 'Maya', center: 'Studio 5' },
  { id: 'c8', name: 'Strength Circuit', level: 'Intermediate', instructor: 'Sam', center: 'Ironworks' },
];

export const uniqueInstructors = Array.from(new Set(mockClasses.map(c => c.instructor)));

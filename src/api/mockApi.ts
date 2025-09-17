import { mockClasses } from '../data/mockClasses';
import { ClassItem } from '../types';

const wait = (ms: number) => new Promise(res => setTimeout(res, ms));

export async function fetchClasses(): Promise<ClassItem[]> {
  // simulate network delay
  await wait(900 + Math.random() * 600);
  // return deep clone so caller can mutate local state safely
  return JSON.parse(JSON.stringify(mockClasses)) as ClassItem[];
}

export async function simulateBooking(classId: string, failureRate = 0.15): Promise<void> {
  // short random delay
  await wait(300 + Math.random() * 500);
  if (Math.random() < failureRate) {
    throw new Error('Simulated booking failure');
  }
  return;
}

import { LucideIcon } from 'lucide-react';

export enum View {
  COMMAND_CENTER = 'COMMAND_CENTER',
  MISSIONS = 'MISSIONS',
  LIBRARY = 'LIBRARY',
  OPS_LAB = 'OPS_LAB',
  RITUAL_CHAMBER = 'RITUAL_CHAMBER',
  WAR_ROOM = 'WAR_ROOM',
  IDENTITY = 'IDENTITY',
  SETTINGS = 'SETTINGS'
}

export interface MenuItem {
  id: View;
  label: string;
  icon: LucideIcon;
}

export interface Mission {
  id: string;
  codename: string;
  objective: string;
  progress: number;
  dueDate: string;
  status: 'ON_TRACK' | 'BEHIND' | 'CRITICAL';
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  status: 'PAST' | 'ACTIVE' | 'FUTURE';
  iconType: 'MEETING' | 'MISSION' | 'INTEL' | 'RITUAL';
}

export interface Ritual {
  id: string;
  name: string;
  duration: string;
  type: string;
}

export interface DocumentFile {
  id: string;
  name: string;
  type: 'PDF' | 'NOTE' | 'AUDIO' | 'IMAGE';
  size: string;
  date: string;
}
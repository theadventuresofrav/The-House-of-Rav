import { 
  LayoutDashboard, 
  Target, 
  Library, 
  FlaskConical, 
  Flame, 
  Swords, 
  Fingerprint, 
  Settings,
  Briefcase,
  FileText,
  BrainCircuit,
  Radio
} from 'lucide-react';
import { View, MenuItem, Mission, TimelineEvent, DocumentFile, Ritual } from './types';

export const MENU_ITEMS: MenuItem[] = [
  { id: View.COMMAND_CENTER, label: 'Command Center', icon: LayoutDashboard },
  { id: View.MISSIONS, label: 'Missions', icon: Target },
  { id: View.LIBRARY, label: 'Library', icon: Library },
  { id: View.OPS_LAB, label: 'Ops Lab', icon: FlaskConical },
  { id: View.RITUAL_CHAMBER, label: 'Ritual Chamber', icon: Flame },
  { id: View.WAR_ROOM, label: 'War Room', icon: Swords },
  { id: View.IDENTITY, label: 'Identity', icon: Fingerprint },
  { id: View.SETTINGS, label: 'Settings', icon: Settings },
];

export const MOCK_MISSIONS: Mission[] = [
  {
    id: 'm1',
    codename: 'OPERATION FAIRWAY',
    objective: 'Secure the asset from the northern sector.',
    progress: 75,
    dueDate: '2023-11-15',
    status: 'ON_TRACK',
    priority: 'HIGH'
  },
  {
    id: 'm2',
    codename: 'PROJECT: SILENT ECHO',
    objective: 'Analyze competitor signal traffic.',
    progress: 30,
    dueDate: '2023-11-20',
    status: 'BEHIND',
    priority: 'MEDIUM'
  },
  {
    id: 'm3',
    codename: 'PROTOCOL: OMEGA',
    objective: 'Establish deep cover identity.',
    progress: 90,
    dueDate: '2023-11-12',
    status: 'CRITICAL',
    priority: 'HIGH'
  },
  {
    id: 'm4',
    codename: 'INITIATIVE: BLUE SKY',
    objective: 'Long-term resource acquisition.',
    progress: 10,
    dueDate: '2023-12-01',
    status: 'ON_TRACK',
    priority: 'LOW'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { id: 't1', time: '06:00', title: 'Morning Brief', status: 'PAST', iconType: 'INTEL' },
  { id: 't2', time: '08:30', title: 'Asset Review', status: 'PAST', iconType: 'MEETING' },
  { id: 't3', time: '11:00', title: 'Ops Sync', status: 'ACTIVE', iconType: 'MISSION' },
  { id: 't4', time: '14:00', title: 'Deep Work', status: 'FUTURE', iconType: 'RITUAL' },
  { id: 't5', time: '16:30', title: 'Debrief', status: 'FUTURE', iconType: 'MEETING' },
];

export const MOCK_DOCS: DocumentFile[] = [
  { id: 'd1', name: 'Sector_7_Analysis.pdf', type: 'PDF', size: '2.4 MB', date: 'Oct 24' },
  { id: 'd2', name: 'Field_Notes_Alpha.txt', type: 'NOTE', size: '12 KB', date: 'Oct 25' },
  { id: 'd3', name: 'Intercept_Audio_44.mp3', type: 'AUDIO', size: '14 MB', date: 'Oct 26' },
  { id: 'd4', name: 'Target_Visual_01.jpg', type: 'IMAGE', size: '4.1 MB', date: 'Oct 27' },
];

export const MOCK_RITUALS: Ritual[] = [
  { id: 'r1', name: 'Morning Priming', duration: '15 min', type: 'Focus' },
  { id: 'r2', name: 'Deep State Theta', duration: '45 min', type: 'Meditation' },
  { id: 'r3', name: 'Tactical Breathwork', duration: '10 min', type: 'Somatic' },
];

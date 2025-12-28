export interface Track {
  id: string;
  title: string;
  iconName: 'Cpu' | 'Brain' | 'Rocket';
  description: string;
  color: string; // Tailwind color class stub (e.g., 'cyan', 'purple')
}

export type EventType = 'Speaking Session' | 'Workshop' | 'Contest';

export interface EventSession {
  id: string;
  timeStart: string;
  timeEnd: string;
  trackId: string;
  type: EventType;
  title: string;
  hostName: string;
  description: string;
  image?: string;
}

export interface Host {
  id: string;
  name: string;
  role: string;
  eventsCount: number;
  imageUrl: string;
  socials?: {
    linkedin?: string;
    twitter?: string;
  };
}

export type TimeSlot = 'Morning' | 'Afternoon' | 'Evening';
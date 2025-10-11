import { User } from './user';

export type EventCategory = 
  | 'career_fair' 
  | 'workshop' 
  | 'lecture' 
  | 'cultural' 
  | 'networking' 
  | 'sports' 
  | 'academic' 
  | 'other';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  location: {
    type: 'physical' | 'virtual';
    details: string;
    link?: string;
  };
  category: EventCategory;
  hostId: string;
  host: User;
  department?: string;
  capacity?: number;
  coverImage?: string;
  attendees: {
    count: number;
    users?: User[];
  };
  rsvpDeadline?: string;
  feedback?: {
    rating: number;
    count: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface EventRsvp {
  id: string;
  eventId: string;
  userId: string;
  status: 'going' | 'not_going' | 'maybe';
  createdAt: string;
  updatedAt: string;
}

export interface EventFeedback {
  id: string;
  eventId: string;
  userId: string;
  rating: number;
  comment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EventFilters {
  dateRange?: {
    start: Date;
    end: Date;
  };
  category?: EventCategory;
  department?: string;
  hostId?: string;
  search?: string;
}
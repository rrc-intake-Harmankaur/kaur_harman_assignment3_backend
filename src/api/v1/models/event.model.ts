export type EventStatus = "active" | "cancelled" | "completed";
export type EventCategory = "conference" | "workshop" | "meetup" | "seminar" | "general";

export interface CreateEventInput {
  name: string;
  date: string; // ISO string
  capacity: number;
  registrationCount?: number;
  status?: EventStatus;
  category?: EventCategory;
}

export interface EventEntity {
  id: string;
  name: string;
  date: string;
  capacity: number;
  registrationCount: number;
  status: EventStatus;
  category: EventCategory;
  createdAt: string;
  updatedAt: string;
}
import {
  createEvent,
  deleteEvent,
  getAllEvents,
  getEventById,
  getNextEventId,
  updateEvent,
} from "../repositories/event.repository";

import { CreateEventInput, EventEntity } from "../models/event.model";

export class EventService {
  async createEvent(input: CreateEventInput): Promise<EventEntity> {
    const id = await getNextEventId();
    const now = new Date().toISOString();

    const event: EventEntity = {
      id,
      name: input.name,
      date: new Date(input.date).toISOString(),
      capacity: input.capacity,
      registrationCount: input.registrationCount ?? 0,
      status: input.status ?? "active",
      category: input.category ?? "general",
      createdAt: now,
      updatedAt: now,
    };

    return createEvent(event);
  }

  async getAllEvents(): Promise<EventEntity[]> {
    return getAllEvents();
  }

  async getEventById(id: string): Promise<EventEntity | null> {
    return getEventById(id);
  }

  async updateEvent(
    id: string,
    patch: Partial<CreateEventInput>
  ): Promise<EventEntity | null> {
    const existing = await getEventById(id);
    if (!existing) return null;

    await updateEvent(id, { ...patch });
    return getEventById(id); // return updated doc
  }

  async deleteEvent(id: string): Promise<boolean> {
    const existing = await getEventById(id);
    if (!existing) return false;

    await deleteEvent(id);
    return true;
  }
}




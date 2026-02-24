import { db } from "../../../../config/firebaseConfig";
import { CreateEventInput, EventEntity } from "../models/event.model";

const COLLECTION = "events";

export const createEvent = async (data: EventEntity): Promise<EventEntity> => {
  await db.collection(COLLECTION).doc(data.id).set(data);
  return data;
};

export const getAllEvents = async (): Promise<EventEntity[]> => {
  const snapshot = await db.collection(COLLECTION).get();
  return snapshot.docs.map((doc) => doc.data() as EventEntity);
};

export const getEventById = async (id: string): Promise<EventEntity | null> => {
  const doc = await db.collection(COLLECTION).doc(id).get();
  if (!doc.exists) return null;
  return doc.data() as EventEntity;
};

export const updateEvent = async (
  id: string,
  data: Partial<CreateEventInput>
): Promise<void> => {
  await db.collection(COLLECTION).doc(id).update(data);
};

export const deleteEvent = async (id: string): Promise<void> => {
  await db.collection(COLLECTION).doc(id).delete();
};
import { Request, Response } from "express";
import { HTTP_STATUS } from "../constrants/httpstatus";
import { EventService } from "../services/event.service";

const service = new EventService();

export const createEvent = async (req: Request, res: Response) => {
  const created = await service.createEvent(req.body);
  return res.status(HTTP_STATUS.CREATED).json({
    message: "Event created",
    data: created,
  });
};

export const getAllEvents = async (_req: Request, res: Response) => {
  const events = await service.getAllEvents();
  return res.status(HTTP_STATUS.OK).json({ data: events });
};

export const getEventById = async (req: Request, res: Response) => {
  const event = await service.getEventById(req.params.id as string);
  if (!event) return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Event not found" });
  return res.status(HTTP_STATUS.OK).json({ data: event });
};

export const updateEvent = async (req: Request, res: Response) => {
  const updated = await service.updateEvent(req.params.id as string, req.body);
  if (!updated) return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Event not found" });
  return res.status(HTTP_STATUS.OK).json({ message: "Event updated", data: updated });
};

export const deleteEvent = async (req: Request, res: Response) => {
  const ok = await service.deleteEvent(req.params.id as string);
  if (!ok) return res.status(HTTP_STATUS.NOT_FOUND).json({ message: "Event not found" });
  return res.status(HTTP_STATUS.OK).json({ message: "Event deleted" });
};
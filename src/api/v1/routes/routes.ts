import { Router } from "express";
import { validateBody } from "../middleware/validateBody";
import { createEventSchema } from "../validation/event.validation";
import { createEvent, deleteEvent, getAllEvents, getEventById, updateEvent } from "../controllers/controller";

const router = Router();

router.post("/events", validateBody(createEventSchema), createEvent);
router.get("/events", getAllEvents);
router.get("/events/:id", getEventById);
router.put("/events/:id", updateEvent);
router.delete("/events/:id", deleteEvent);

export default router;
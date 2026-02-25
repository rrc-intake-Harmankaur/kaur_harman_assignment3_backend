import Joi from "joi";

export const createEventSchema = Joi.object({
  name: Joi.string().min(3).required().messages({
    "any.required": "Name is required",
    "string.min": "Name length must be at least 3 characters long"
  }),

  date: Joi.date().iso().greater("now").required().messages({

    "any.required": "Date is required",
    "date.base": "Date must be a valid date",
    "date.greater": "Date must be greater than now",
  }),

  capacity: Joi.number().integer().min(5).required().messages({
    "any.required": "Capacity is required",
    "number.base": "Capacity must be a number",
    "number.integer": "Capacity must be an integer",
    "number.min": "Capacity must be greater than or equal to 5",
  }),

  registrationCount: Joi.number().integer().min(0).max(Joi.ref("capacity")).messages({  
    "number.base": "Registration count must be a number",
    "number.integer": "Registration count must be an integer",
    "number.max": "Registration count must be less than or equal to capacity",
  }),

  status: Joi.string()
    .valid("active", "cancelled", "completed")
    .default("active").messages({
      "any.only": "Status must be one of [active, cancelled, completed]",
      "string.base": "Status must be a string",
    }),

  category: Joi.string()
    .valid("conference", "workshop", "meetup", "seminar", "general")
    .default("general"),
}).options({
  abortEarly: true, 
  stripUnknown: true,
});

export const eventIdParamSchema = Joi.object({
  id: Joi.string().required(),
}).options({
  abortEarly: true,
});

export const updateEventSchema = Joi.object({
  name: Joi.string().min(3).optional(),

  date: Joi.date().iso().greater("now").optional(),

  capacity: Joi.number().integer().min(5).optional(),

  registrationCount: Joi.number().integer().min(0).optional(),

  status: Joi.string().valid("active", "cancelled", "completed").optional(),

  category: Joi.string()
    .valid("conference", "workshop", "meetup", "seminar", "general")
    .optional(),
})
  .min(1)
  .options({
    abortEarly: true,
    stripUnknown: true,
  });
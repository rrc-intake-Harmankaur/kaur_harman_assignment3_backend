// IMPORTANT: mock the repository module (named exports)
jest.mock("../../src/api/v1/repositories/event.repository", () => ({
  getNextEventId: jest.fn(),
  createEvent: jest.fn(),
  getAllEvents: jest.fn(),
  getEventById: jest.fn(),
  updateEvent: jest.fn(),
  deleteEvent: jest.fn(),
}));

import {
  getNextEventId,
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
} from "../src/api/v1/repositories/event.repository";

import { EventService } from "../src/api/v1/services/event.service";
import { CreateEventInput, EventEntity } from "../src/api/v1/models/event.model";

describe("EventService )", () => {
  const service = new EventService();

  const mockEvent: EventEntity = {
    id: "evt_000001",
    name: "Test Event",
    date: "2099-12-25T09:00:00.000Z",
    capacity: 100,
    registrationCount: 0,
    status: "active",
    category: "general",
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should call createEvent when creating an event", async () => {
    // Arrange
    const input: CreateEventInput = {
      name: "Test Event",
      date: "2099-12-25T09:00:00.000Z",
      capacity: 100,
    };

    (getNextEventId as jest.Mock).mockResolvedValue("evt_000001");
    (createEvent as jest.Mock).mockResolvedValue(mockEvent);

    // Act
    const result = await service.createEvent(input);

    // Assert
    expect(getNextEventId).toHaveBeenCalledTimes(1);
    expect(createEvent).toHaveBeenCalledTimes(1);
    expect(result).toEqual(mockEvent);
  });

  it("should call getAllEvents when getting all events", async () => {
    // Arrange
    (getAllEvents as jest.Mock).mockResolvedValue([mockEvent]);

    // Act
    const result = await service.getAllEvents();

    // Assert
    expect(getAllEvents).toHaveBeenCalledTimes(1);
    expect(result).toEqual([mockEvent]);
  });

  it("should call getEventById when getting one event", async () => {
    // Arrange
    (getEventById as jest.Mock).mockResolvedValue(mockEvent);

    // Act
    const result = await service.getEventById("evt_000001");

    // Assert
    expect(getEventById).toHaveBeenCalledWith("evt_000001");
    expect(result).toEqual(mockEvent);
  });

  it("should update and return updated event when event exists", async () => {
    // Arrange
    const patch = { name: "Updated Name" };

    // First call: existing check
    // Second call: return updated doc
    (getEventById as jest.Mock)
      .mockResolvedValueOnce(mockEvent)
      .mockResolvedValueOnce({ ...mockEvent, ...patch });

    (updateEvent as jest.Mock).mockResolvedValue(undefined);

    // Act
    const result = await service.updateEvent("evt_000001", patch);

    // Assert
    expect(getEventById).toHaveBeenCalledTimes(2);
    expect(getEventById).toHaveBeenNthCalledWith(1, "evt_000001");
    expect(updateEvent).toHaveBeenCalledWith("evt_000001", patch);
    expect(getEventById).toHaveBeenNthCalledWith(2, "evt_000001");
    expect(result?.name).toBe("Updated Name");
  });

  it("should return null when updating non-existing event", async () => {
    // Arrange
    (getEventById as jest.Mock).mockResolvedValue(null);

    // Act
    const result = await service.updateEvent("evt_999999", { name: "X" });

    // Assert
    expect(getEventById).toHaveBeenCalledWith("evt_999999");
    expect(updateEvent).not.toHaveBeenCalled();
    expect(result).toBeNull();
  });

  it("should delete and return true when event exists", async () => {
    // Arrange
    (getEventById as jest.Mock).mockResolvedValue(mockEvent);
    (deleteEvent as jest.Mock).mockResolvedValue(undefined);

    // Act
    const result = await service.deleteEvent("evt_000001");

    // Assert
    expect(getEventById).toHaveBeenCalledWith("evt_000001");
    expect(deleteEvent).toHaveBeenCalledWith("evt_000001");
    expect(result).toBe(true);
  });

  it("should return false when deleting non-existing event", async () => {
    // Arrange
    (getEventById as jest.Mock).mockResolvedValue(null);

    // Act
    const result = await service.deleteEvent("evt_999999");

    // Assert
    expect(getEventById).toHaveBeenCalledWith("evt_999999");
    expect(deleteEvent).not.toHaveBeenCalled();
    expect(result).toBe(false);
  });
});
import { createEventSchema } from "../src/api/v1/validation/event.validation";

describe("createEventSchema (Joi) validation", () => {
  // Arrange helper: always-valid future date (far future so it never becomes “past”)
  const FUTURE_DATE = "2099-12-25T09:00:00.000Z";

  it('should fail when "capacity" is less than 5', () => {
    // Arrange
    const payload = {
      name: "Small Event",
      date: FUTURE_DATE,
      capacity: 4,
    };

    // Act
    const { error } = createEventSchema.validate(payload);

    // Assert
    expect(error).toBeTruthy();
    expect(error?.details[0].message).toBe('"capacity" must be greater than or equal to 5');
  });

  it('should fail when "capacity" is not an integer', () => {
    // Arrange
    const payload = {
      name: "Test Event",
      date: FUTURE_DATE,
      capacity: 50.5,
    };

    // Act
    const { error } = createEventSchema.validate(payload);

    // Assert
    expect(error).toBeTruthy();
    expect(error?.details[0].message).toBe('"capacity" must be an integer');
  });

  it('should fail when "date" is not greater than "now"', () => {
    // Arrange
    const payload = {
      name: "Past Event",
      date: "2000-12-25T09:00:00.000Z",
      capacity: 100,
    };

    // Act
    const { error } = createEventSchema.validate(payload);

    // Assert
    expect(error).toBeTruthy();
    expect(error?.details[0].message).toBe('"date" must be greater than "now"');
  });

  it("should apply defaults when optional fields are missing", () => {
    // Arrange
    const payload = {
      name: "Small Event",
      date: FUTURE_DATE,
      capacity: 5,
    };

    // Act
    const { error, value } = createEventSchema.validate(payload);

    // Assert
    expect(error).toBeUndefined();
    expect(value.registrationCount).toBe(0);
    expect(value.status).toBe("active");
    expect(value.category).toBe("general");
  });

  it('should fail when "registrationCount" is greater than "capacity"', () => {
    // Arrange
    const payload = {
      name: "Overbooked Event",
      date: FUTURE_DATE,
      capacity: 100,
      registrationCount: 150,
    };

    // Act
    const { error } = createEventSchema.validate(payload);

    // Assert
    expect(error).toBeTruthy();
    expect(error?.details[0].message).toBe(
      '"registrationCount" must be less than or equal to ref:capacity'
    );
  });
});
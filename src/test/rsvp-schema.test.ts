import { describe, expect, it } from "vitest";

import { rsvpSchema } from "@/lib/rsvp-schema";

const validResponse = {
  guestName: "Asha Desai",
  guestCount: 2,
  attendance: "attending",
  message: "Congratulations!",
} as const;

describe("RSVP validation", () => {
  it("trims a valid guest name and optional message", () => {
    const result = rsvpSchema.parse({
      ...validResponse,
      guestName: "  Asha Desai  ",
      message: "  Congratulations!  ",
    });

    expect(result.guestName).toBe("Asha Desai");
    expect(result.message).toBe("Congratulations!");
  });

  it("requires a guest name of at most 100 characters", () => {
    expect(rsvpSchema.safeParse({ ...validResponse, guestName: " " }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...validResponse, guestName: "A".repeat(101) }).success).toBe(
      false,
    );
  });

  it("accepts only a whole guest count from 1 through 20", () => {
    expect(rsvpSchema.safeParse({ ...validResponse, guestCount: 0 }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...validResponse, guestCount: 1.5 }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...validResponse, guestCount: 21 }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...validResponse, guestCount: 20 }).success).toBe(true);
  });

  it("accepts only attending or declined", () => {
    expect(rsvpSchema.safeParse({ ...validResponse, attendance: "maybe" }).success).toBe(false);
    expect(rsvpSchema.safeParse({ ...validResponse, attendance: "declined" }).success).toBe(true);
  });

  it("allows no message but limits a supplied message to 1000 characters", () => {
    expect(rsvpSchema.safeParse({ ...validResponse, message: undefined }).success).toBe(true);
    expect(rsvpSchema.safeParse({ ...validResponse, message: "A".repeat(1001) }).success).toBe(
      false,
    );
  });
});

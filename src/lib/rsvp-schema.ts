import { z } from "zod";

export const rsvpSchema = z.object({
  guestName: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Please keep your name under 100 characters."),
  guestCount: z
    .number({ error: "Enter the number of guests." })
    .int("Use a whole number of guests.")
    .min(1, "At least one guest is required.")
    .max(20, "For more than 20 guests, please contact the family directly."),
  attendance: z.enum(["attending", "declined"], {
    error: "Please choose whether you will attend.",
  }),
  message: z
    .string()
    .trim()
    .max(1000, "Please keep your message under 1,000 characters.")
    .optional(),
});

export type RsvpInput = z.infer<typeof rsvpSchema>;

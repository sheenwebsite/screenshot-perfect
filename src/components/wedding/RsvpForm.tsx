import { LoaderCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";

import { supabase } from "@/integrations/supabase/client";
import { rsvpSchema } from "@/lib/rsvp-schema";

type Attendance = "attending" | "declined";

export function RsvpForm() {
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("1");
  const [attendance, setAttendance] = useState<Attendance>("attending");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const result = rsvpSchema.safeParse({
      guestName,
      guestCount: Number(guestCount),
      attendance,
      message,
    });

    if (!result.success) {
      setStatus({
        type: "error",
        text: result.error.issues[0]?.message ?? "Please check your response.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatus(null);

    const { error } = await supabase.from("wedding_rsvps").insert({
      guest_name: result.data.guestName,
      guest_count: result.data.guestCount,
      attendance: result.data.attendance,
      message: result.data.message || null,
    });

    if (error) {
      setStatus({
        type: "error",
        text: "Your response could not be saved. Please try again in a moment.",
      });
      setIsSubmitting(false);
      return;
    }

    setStatus({
      type: "success",
      text:
        result.data.attendance === "attending"
          ? "Thank you! Your RSVP has been received. We look forward to celebrating with you."
          : "Thank you for letting us know. Your response has been received.",
    });
    setGuestName("");
    setGuestCount("1");
    setAttendance("attending");
    setMessage("");
    setIsSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-12 max-w-2xl text-left" noValidate>
      <div className="grid gap-7 sm:grid-cols-[minmax(0,1fr)_10rem]">
        <div>
          <label htmlFor="guest-name" className="form-label">
            Guest name
          </label>
          <input
            id="guest-name"
            name="guestName"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={guestName}
            onChange={(event) => setGuestName(event.target.value)}
            className="form-field"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="guest-count" className="form-label">
            Number of guests
          </label>
          <input
            id="guest-count"
            name="guestCount"
            type="number"
            min={1}
            max={20}
            step={1}
            required
            value={guestCount}
            onChange={(event) => setGuestCount(event.target.value)}
            className="form-field"
          />
        </div>
      </div>

      <fieldset className="mt-8">
        <legend className="form-label">Will you be joining us?</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <label
            className={`attendance-option ${attendance === "attending" ? "attendance-option-active" : ""}`}
          >
            <input
              type="radio"
              name="attendance"
              value="attending"
              checked={attendance === "attending"}
              onChange={() => setAttendance("attending")}
              className="size-4 accent-primary"
            />
            <span>Joyfully accepts</span>
          </label>
          <label
            className={`attendance-option ${attendance === "declined" ? "attendance-option-active" : ""}`}
          >
            <input
              type="radio"
              name="attendance"
              value="declined"
              checked={attendance === "declined"}
              onChange={() => setAttendance("declined")}
              className="size-4 accent-primary"
            />
            <span>Regretfully declines</span>
          </label>
        </div>
      </fieldset>

      <div className="mt-8">
        <label htmlFor="guest-message" className="form-label">
          A personal message{" "}
          <span className="normal-case tracking-normal text-muted-foreground">(optional)</span>
        </label>
        <textarea
          id="guest-message"
          name="message"
          rows={4}
          maxLength={1000}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="form-field resize-none"
          placeholder="Share your good wishes for the couple"
        />
      </div>

      <div className="mt-8 flex flex-col items-center">
        <button type="submit" disabled={isSubmitting} className="button-primary min-w-52">
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
          {isSubmitting ? "Sending RSVP" : "Submit RSVP"}
        </button>
        {status ? (
          <p
            className={`mt-5 max-w-lg text-center font-sans text-sm leading-6 ${status.type === "error" ? "text-destructive" : "text-sage"}`}
            role={status.type === "error" ? "alert" : "status"}
          >
            {status.text}
          </p>
        ) : null}
      </div>
    </form>
  );
}

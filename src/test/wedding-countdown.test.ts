import { describe, expect, it } from "vitest";

import { getWeddingCountdown, RECEPTION_TIMESTAMP } from "@/lib/wedding";

describe("Wedding countdown", () => {
  it("counts the full day before the 12:30 PM Belagavi reception", () => {
    const oneDayBefore = RECEPTION_TIMESTAMP - 86_400_000;

    expect(getWeddingCountdown(oneDayBefore)).toEqual({
      days: 1,
      hours: 0,
      minutes: 0,
      seconds: 0,
      phase: "upcoming",
    });
  });

  it("keeps one second remaining just before the reception", () => {
    const values = getWeddingCountdown(RECEPTION_TIMESTAMP - 1000);

    expect(values.seconds).toBe(1);
    expect(values.days).toBe(0);
    expect(values.phase).toBe("upcoming");
  });

  it("shows the celebration state when the reception begins", () => {
    const values = getWeddingCountdown(RECEPTION_TIMESTAMP);

    expect(values.phase).toBe("today");
    expect(values.days).toBe(0);
    expect(values.seconds).toBe(0);
  });

  it("stays at zero after the reception ends", () => {
    const values = getWeddingCountdown(RECEPTION_TIMESTAMP + 10_800_000);

    expect(values).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0, phase: "complete" });
  });
});

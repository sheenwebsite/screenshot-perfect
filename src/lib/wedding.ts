export const RECEPTION_TIMESTAMP = Date.parse("2026-12-18T12:30:00+05:30");
export const RECEPTION_END_TIMESTAMP = Date.parse("2026-12-18T15:30:00+05:30");

export type CountdownPhase = "upcoming" | "today" | "complete";

export type CountdownValues = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  phase: CountdownPhase;
};

export function getWeddingCountdown(now: number): CountdownValues {
  const remaining = Math.max(0, RECEPTION_TIMESTAMP - now);
  const totalSeconds = Math.floor(remaining / 1000);
  const phase: CountdownPhase =
    now < RECEPTION_TIMESTAMP ? "upcoming" : now < RECEPTION_END_TIMESTAMP ? "today" : "complete";

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    phase,
  };
}

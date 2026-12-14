export interface BusinessHoursStatus {
  isAfterHours: boolean;
  day: string;
  timeLabel: string;
  nextOpenLabel: string;
}

/**
 * Evaluates RoofiT Chromadek Factory business hours in Harare time (CAT / Africa/Harare):
 * - Mon–Fri: 08:00 – 17:00 (after-hours before 08:00 or from 17:00)
 * - Saturday: 08:00 – 14:40 (after-hours before 08:00 or from 14:40)
 * - Sunday: After-hours all day
 */
export function getRoofitBusinessHoursStatus(now: Date = new Date()): BusinessHoursStatus {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Harare",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const day = parts.find((p) => p.type === "weekday")?.value || "Mon";
    const hour = Number(parts.find((p) => p.type === "hour")?.value || "12");
    const minute = Number(parts.find((p) => p.type === "minute")?.value || "0");
    const totalMinutes = hour * 60 + minute;
    const timeLabel = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} CAT`;

    const openMinutes = 8 * 60; // 08:00
    const weekdayCloseMinutes = 17 * 60; // 17:00
    const saturdayAfterHoursStart = 14 * 60 + 40; // 14:40

    if (day === "Sun") {
      return {
        isAfterHours: true,
        day,
        timeLabel,
        nextOpenLabel: "Monday at 08:00",
      };
    }

    if (day === "Sat") {
      const isAfterHours = totalMinutes < openMinutes || totalMinutes >= saturdayAfterHoursStart;
      return {
        isAfterHours,
        day,
        timeLabel,
        nextOpenLabel: totalMinutes < openMinutes ? "today at 08:00" : "Monday at 08:00",
      };
    }

    // Mon–Fri
    const isAfterHours = totalMinutes < openMinutes || totalMinutes >= weekdayCloseMinutes;
    const nextOpenLabel =
      totalMinutes < openMinutes
        ? "today at 08:00"
        : day === "Fri"
          ? "Saturday at 08:00"
          : "tomorrow at 08:00";

    return {
      isAfterHours,
      day,
      timeLabel,
      nextOpenLabel,
    };
  } catch {
    return {
      isAfterHours: false,
      day: "Mon",
      timeLabel: "CAT",
      nextOpenLabel: "08:00",
    };
  }
}

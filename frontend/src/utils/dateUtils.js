// src/utils/dateUtils.js

// Format a JS Date to YYYY-MM-DD
export const toISODate = (date = new Date()) => {
  const d = new Date(date);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

// Return start/end in YYYY-MM-DD for each range type
export function getDateRange(range = "daily", customStart, customEnd) {
  const today = new Date();

  switch (range) {
    case "weekly": {
      const start = new Date(today);
      start.setDate(today.getDate() - 6);
      return { startDate: toISODate(start), endDate: toISODate(today) };
    }
    case "monthly": {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      return { startDate: toISODate(start), endDate: toISODate(today) };
    }
    case "custom": {
      if (!customStart || !customEnd)
        throw new Error("Custom range requires both start and end dates");
      return { startDate: customStart, endDate: customEnd };
    }
    case "daily":
    default:
      return { startDate: toISODate(today), endDate: toISODate(today) };
  }
}

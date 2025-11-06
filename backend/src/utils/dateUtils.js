// src/utils/dateUtils.js

/**
 * rangeType: 'daily' | 'weekly' | 'monthly' | 'custom'
 * customStart/customEnd expected 'YYYY-MM-DD' strings for custom
 * returns { startDate: 'YYYY-MM-DD', endDate: 'YYYY-MM-DD' }
 */
export function getDateRange(rangeType = "daily", customStart, customEnd) {
  const today = new Date();
  const toISODate = (d) => d.toISOString().split("T")[0];

  let startDate, endDate;

  switch ((rangeType || "daily").toLowerCase()) {
    case "weekly": {
      // last 7 days including today
      const s = new Date(today);
      s.setDate(today.getDate() - 6); // 7-day window
      startDate = toISODate(s);
      endDate = toISODate(today);
      break;
    }
    case "monthly": {
      const s = new Date(today.getFullYear(), today.getMonth(), 1);
      startDate = toISODate(s);
      endDate = toISODate(today);
      break;
    }
    case "custom": {
      if (!customStart || !customEnd) throw new Error("custom range requires start and end");
      startDate = customStart;
      endDate = customEnd;
      break;
    }
    case "daily":
    default: {
      startDate = toISODate(today);
      endDate = toISODate(today);
      break;
    }
  }

  return { startDate, endDate };
}

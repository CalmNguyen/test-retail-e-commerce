export const logEvent = (
  action: string,
  category?: string,
  label?: string,
  value?: number
) => {
  try {
    if (typeof window === "undefined" || !(window as any).gtag) return;

    (window as any).gtag("event", action, {
      event_category: category,
      event_label: label,
      value,
    });
  } catch (err) {
    // 🔇 Không throw để tránh ảnh hưởng luồng chính
    if (process.env.NODE_ENV === "development") {
      console.warn("GA logEvent error:", err);
    }
  }
};

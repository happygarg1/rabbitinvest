// Simple in-app reminder checker. Optionally uses EmailJS if configured.
// To enable email, set environment variables in Vercel:
// VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY

let intervalId = null;

export function startReminderWatcher(getReminders, onTrigger) {
  stopReminderWatcher();
  intervalId = setInterval(() => {
    const now = new Date();
    const reminders = getReminders();
    reminders.forEach((r) => {
      if (r.sent) return;
      const when = new Date(`${r.date}T${r.time}`);
      if (when <= now) {
        onTrigger(r);
      }
    });
  }, 30 * 1000); // check every 30s
}

export function stopReminderWatcher() {
  if (intervalId) clearInterval(intervalId);
  intervalId = null;
}

export function hasEmailJSConfigured(){
  return !!(
    import.meta.env.VITE_EMAILJS_SERVICE_ID &&
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );
}

export async function sendEmailReminder(reminder, toEmail) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (!serviceId || !templateId || !publicKey) {
    console.warn('EmailJS not configured. Skipping email send.');
    return { ok: false, skipped: true };
  }
  try {
    const emailjs = await import('@emailjs/browser');
    await emailjs.send(
      serviceId,
      templateId,
      {
        title: reminder.title,
        date: reminder.date,
        time: reminder.time,
        message: reminder.note || '',
        to_email: toEmail || '',
      },
      { publicKey }
    );
    return { ok: true };
  } catch (e) {
    console.error('EmailJS error', e);
    return { ok: false, error: e };
  }
}

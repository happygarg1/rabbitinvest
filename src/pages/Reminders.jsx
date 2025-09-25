import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext.jsx';
import { getReminders, saveReminders } from '../utils/storage';
import { startReminderWatcher, stopReminderWatcher, sendEmailReminder, hasEmailJSConfigured } from '../utils/reminderService';
import { format } from 'date-fns';

export default function RemindersPage(){
  const { email, isLoggedIn } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ id:null, title:'', date:'', time:'', note:'' });
  const { show } = useToast();

  useEffect(()=>{
    if (email){
      setItems(getReminders(email));
      startReminderWatcher(
        () => getReminders(email),
        async (rem) => {
          // In-app popup
          show(`Reminder: ${rem.title} at ${rem.time}`, 'info', 5000);
          // Web Notifications API
          if ('Notification' in window){
            if (Notification.permission === 'granted'){
              new Notification(rem.title, { body: `${rem.date} ${rem.time}${rem.note?` — ${rem.note}`:''}` });
            } else if (Notification.permission !== 'denied'){
              Notification.requestPermission().then((perm)=>{
                if (perm === 'granted') new Notification(rem.title, { body: `${rem.date} ${rem.time}` });
              });
            }
          }
          await sendEmailReminder(rem, email);
          const updated = getReminders(email).map(r => r.id===rem.id?{...r, sent:true}:r);
          setItems(updated);
          saveReminders(email, updated);
        }
      );
    }
    return () => stopReminderWatcher();
  },[email]);

  if (!isLoggedIn) return (<div style={{padding:16}}>Please login first.</div>);

  const onSubmit=(e)=>{
    e.preventDefault();
    if(!form.title || !form.date || !form.time) return;
    const next = [...items];
    if (form.id){
      const i = next.findIndex(x=>x.id===form.id);
      if(i>=0) next[i] = {...form};
    } else {
      next.push({ ...form, id: crypto.randomUUID(), sent:false });
    }
    setItems(next); saveReminders(email, next); setForm({ id:null, title:'', date:'', time:'', note:'' });
    show(form.id ? 'Reminder updated' : 'Reminder added', 'success');
  };

  const remove=(id)=>{
    const next = items.filter(x=>x.id!==id);
    setItems(next); saveReminders(email, next);
    show('Reminder deleted', 'success');
  };

  const edit=(r)=> setForm(r);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto p-4">
        <h2 className="text-xl font-semibold mb-3">Reminders</h2>
        {!hasEmailJSConfigured() && (
          <div className="mb-3 text-sm border border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700 dark:bg-amber-900/20 dark:text-amber-300 rounded p-3">
            EmailJS is not configured. Emails will be skipped. Add keys in <code>.env</code> and restart. See README.
          </div>
        )}
        {hasEmailJSConfigured() && (
          <div className="mb-3">
            <button
              type="button"
              className="text-sm border px-3 py-2 rounded"
              onClick={async ()=>{
                const now = new Date();
                const ok = await sendEmailReminder({
                  title: 'Test Reminder',
                  date: format(now, 'yyyy-MM-dd'),
                  time: format(now, 'HH:mm'),
                  note: 'This is a test email from the app.'
                }, email);
                if (ok?.ok) show('Test email sent', 'success'); else show('Failed to send test email', 'error');
              }}
            >
              Send test email
            </button>
          </div>
        )}
        <form onSubmit={onSubmit} className="grid gap-3 max-w-2xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <label className="grid gap-1">
            <span>Title</span>
            <input value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required className="border rounded px-3 py-2 bg-white dark:bg-gray-700" />
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="grid gap-1">
              <span>Date</span>
              <input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required className="border rounded px-3 py-2 bg-white dark:bg-gray-700" />
            </label>
            <label className="grid gap-1">
              <span>Time</span>
              <input type="time" value={form.time} onChange={e=>setForm({...form,time:e.target.value})} required className="border rounded px-3 py-2 bg-white dark:bg-gray-700" />
            </label>
          </div>
          <label className="grid gap-1">
            <span>Note (optional)</span>
            <textarea value={form.note} onChange={e=>setForm({...form,note:e.target.value})} rows={3} className="border rounded px-3 py-2 bg-white dark:bg-gray-700" />
          </label>
          <div className="flex gap-2">
            <button type="submit" className="border px-3 py-2 rounded bg-indigo-600 text-white">{form.id?'Save':'Add'}</button>
            {form.id && <button type="button" onClick={()=>setForm({ id:null, title:'', date:'', time:'', note:'' })} className="border px-3 py-2 rounded">Cancel</button>}
          </div>
        </form>

        <div className="mt-6 grid gap-3">
          {items.map(r => (
            <div key={r.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 bg-white dark:bg-gray-800">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-semibold">{r.title}</div>
                  <div className="text-xs text-gray-500">{r.date} at {r.time} {r.sent?'(sent)':''}</div>
                  {r.note && <div className="mt-2 text-sm">{r.note}</div>}
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>edit(r)} className="text-sm border px-2 py-1 rounded">Edit</button>
                  <span className="sr-only">Delete Reminder</span>
                  <button onClick={()=>remove(r.id)} className="text-sm border px-2 py-1 rounded">Delete</button>
                </div>
              </div>
            </div>
          ))}
          {items.length===0 && <div className="text-gray-500">No reminders yet.</div>}
        </div>
      </div>
    </div>
  );
}

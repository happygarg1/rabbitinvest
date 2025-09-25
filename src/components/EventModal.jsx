import { useEffect, useState } from 'react';

export default function EventModal({ open, onClose, onSave, onDelete, initial }){
  const [form, setForm] = useState(initial || { title:'', date:'', startTime:'09:00', endTime:'10:00', description:'' });

  // Reset form when opening/receiving new initial data
  useEffect(()=>{
    setForm(initial || { title:'', date:'', startTime:'09:00', endTime:'10:00', description:'' });
  },[initial, open]);

  // Prevent background scroll when modal is open
  useEffect(()=>{
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  },[open]);

  if (!open) return null;

  const onSubmit=(e)=>{
    e.preventDefault();
    if (!form.title || !form.date || !form.startTime || !form.endTime) return;
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-[1000]" aria-modal="true" role="dialog">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal panel */}
      <div className="relative h-full w-full grid place-items-center p-4 pointer-events-none">
        <form
          onClick={(e)=>e.stopPropagation()}
          onSubmit={onSubmit}
          className="pointer-events-auto bg-white dark:bg-gray-800 rounded-xl p-5 w-full max-w-md grid gap-3 shadow-2xl border border-gray-200 dark:border-gray-700"
        >
          <h3 className="text-lg font-semibold">{initial?.id ? 'Edit Event' : 'Add Event'}</h3>
          <label className="grid gap-1">
            <span>Title</span>
            <input className="border rounded px-3 py-2 bg-white dark:bg-gray-700" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} required />
          </label>
          <label className="grid gap-1">
            <span>Date</span>
            <input type="date" className="border rounded px-3 py-2 bg-white dark:bg-gray-700" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} required />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="grid gap-1">
              <span>Start</span>
              <input type="time" className="border rounded px-3 py-2 bg-white dark:bg-gray-700" value={form.startTime} onChange={e=>setForm({...form,startTime:e.target.value})} required />
            </label>
            <label className="grid gap-1">
              <span>End</span>
              <input type="time" className="border rounded px-3 py-2 bg-white dark:bg-gray-700" value={form.endTime} onChange={e=>setForm({...form,endTime:e.target.value})} required />
            </label>
          </div>
          <label className="grid gap-1">
            <span>Description</span>
            <textarea rows={3} className="border rounded px-3 py-2 bg-white dark:bg-gray-700" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
          </label>
          <div className="flex justify-end gap-2 mt-2">
            {initial?.id && <button type="button" onClick={()=> onDelete(initial.id)} className="border px-3 py-2 rounded">Delete</button>}
            <button type="button" onClick={onClose} className="border px-3 py-2 rounded">Cancel</button>
            <button type="submit" className="border px-3 py-2 rounded bg-indigo-600 text-white">{initial?.id ? 'Save' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useMemo, useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { getEvents, saveEvents } from '../utils/storage';
import EventModal from '../components/EventModal';
import {
  Calendar as RBCalendar,
  Views,
} from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { dateFnsLocalizer } from 'react-big-calendar';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = {};
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }),
  getDay,
  locales,
});

export default function CalendarPage(){
  const { email, isLoggedIn } = useAuth();
  const [events, setEvents] = useState([]);
  const [view, setView] = useState(Views.MONTH);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  useEffect(()=>{
    if (email) setEvents(getEvents(email));
  },[email]);

  const rbcEvents = useMemo(()=>
    events.map(e=>({
      id: e.id,
      title: e.title,
      start: new Date(`${e.date}T${e.startTime}`),
      end: new Date(`${e.date}T${e.endTime}`),
      resource: e,
    })), [events]);

  const onSelectSlot = ({ start }) => {
    // Use date-fns format to avoid timezone off-by-one on month view
    const dateStr = format(start, 'yyyy-MM-dd');
    setSelected({ title:'', date:dateStr, startTime:'09:00', endTime:'10:00', description:'' });
    setModalOpen(true);
  };

  const onSelectEvent = (ev)=>{
    const e = ev.resource;
    setSelected(e);
    setModalOpen(true);
  };

  const onSave = (form)=>{
    const now = new Date().toISOString();
    const updated = [...events];
    if (selected?.id){
      const idx = updated.findIndex(x=>x.id===selected.id);
      if (idx>=0) updated[idx] = { ...updated[idx], ...form, updatedAt: now };
    } else {
      updated.push({ id: crypto.randomUUID(), ...form, createdAt: now, updatedAt: now });
    }
    setEvents(updated); saveEvents(email, updated); setModalOpen(false); setSelected(null);
  };

  const onDelete = (id)=>{
    const updated = events.filter(x=>x.id!==id);
    setEvents(updated); saveEvents(email, updated); setModalOpen(false); setSelected(null);
  };

  if (!isLoggedIn) return (<div className="p-4">Please login first.</div>);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto p-4">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Calendar</h2>
          <div className="text-sm text-gray-500">View: {view}</div>
        </div>
        <RBCalendar
          localizer={localizer}
          events={rbcEvents}
          views={[Views.MONTH, Views.WEEK]}
          view={view}
          onView={setView}
          date={currentDate}
          onNavigate={(newDate) => setCurrentDate(newDate)}
          startAccessor="start"
          endAccessor="end"
          selectable="ignoreEvents"
          onSelectSlot={onSelectSlot}
          onSelectEvent={onSelectEvent}
          style={{ height: '75vh' }}
          popup
          tooltipAccessor={(event) => {
            const e = event.resource || {};
            const time = e.startTime && e.endTime ? `${e.startTime} - ${e.endTime}` : '';
            const desc = e.description ? `\n${e.description}` : '';
            return `${event.title}${time?` ( ${time} )`:''}${desc}`;
          }}
          eventPropGetter={(event) => {
            return {
              className: 'hover:brightness-110 transition',
              style: { borderRadius: 6, padding: 2 }
            };
          }}
        />
      </div>
      <EventModal
        open={modalOpen}
        onClose={()=>{ setModalOpen(false); setSelected(null); }}
        onSave={onSave}
        onDelete={onDelete}
        initial={selected}
      />
    </div>
  );
}

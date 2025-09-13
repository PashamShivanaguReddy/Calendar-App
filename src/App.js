import React, { useState } from 'react';
import './App.css';

function App() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [events, setEvents] = useState([]);
  const [theme, setTheme] = useState('light');
  const [eventForm, setEventForm] = useState({ name: '', time: '', desc: '' });

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();

  const getDaysArray = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const numDays = daysInMonth(year, month);
    return Array.from({ length: numDays }, (_, i) => i + 1);
  };

  const prevMonth = () => {
    const prev = new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1);
    setCurrentDate(prev);
    setSelectedDay(today.getDate());
  };

  const nextMonth = () => {
    const next = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1);
    setCurrentDate(next);
    setSelectedDay(today.getDate());
  };

  const addEvent = () => {
    if (selectedDay && eventForm.name) {
      setEvents([
        ...events,
        {
          day: selectedDay,
          month: currentDate.getMonth(),
          year: currentDate.getFullYear(),
          name: eventForm.name,
          time: eventForm.time,
          desc: eventForm.desc
        }
      ]);
      setEventForm({ name: '', time: '', desc: '' });
    }
  };

  const deleteEvent = (index) => {
    const newEvents = [...events];
    newEvents.splice(index, 1);
    setEvents(newEvents);
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={theme}>
      <div className="container">
        <div className="calendar-header">
          <h1>Calendar App</h1>
          <div className="toggle-theme" onClick={toggleTheme}>
            {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
          </div>
        </div>

        <div className="nav-buttons">
          <button onClick={prevMonth}>◀ Previous</button>
          <span style={{ fontWeight: 'bold', alignSelf: 'center' }}>
            {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()} | Today: {today.getDate()}/{today.getMonth() + 1}/{today.getFullYear()}
          </span>
          <button onClick={nextMonth}>Next ▶</button>
        </div>

        <div className="calendar">
          {getDaysArray().map((day) => {
            const isToday =
              day === today.getDate() &&
              currentDate.getMonth() === today.getMonth() &&
              currentDate.getFullYear() === today.getFullYear();
            const hasEvent = events.some(
              (e) => e.day === day && e.month === currentDate.getMonth() && e.year === currentDate.getFullYear()
            );
            return (
              <div
                key={day}
                className={`day ${isToday ? 'today' : ''} ${selectedDay === day ? 'selected' : ''}`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
                {hasEvent && <div className="event-dot"></div>}
              </div>
            );
          })}
        </div>

        {selectedDay && (
          <div className="event-form">
            <h3>Add Event for {selectedDay} {currentDate.toLocaleString('default', { month: 'long' })}</h3>
            <input
              type="text"
              placeholder="Event Name"
              value={eventForm.name}
              onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
            />
            <input
              type="time"
              placeholder="Event Time"
              value={eventForm.time}
              onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
            />
            <textarea
              placeholder="Description"
              value={eventForm.desc}
              onChange={(e) => setEventForm({ ...eventForm, desc: e.target.value })}
            ></textarea>
            <button onClick={addEvent}>Add Event</button>
          </div>
        )}

        <div className="events">
          <h3>All Events</h3>
          <ul>
            {events.map((e, index) => (
              <li key={index}>
                {e.day}/{e.month + 1}/{e.year} - {e.time} - {e.name}: {e.desc}{' '}
                <button onClick={() => deleteEvent(index)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;

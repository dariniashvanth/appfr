import { useState } from "react";

function Calendar({ availability, onSelect }) {
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setSelectedTime(""); // reset time when date changes
    if (onSelect) onSelect(e.target.value, null);
  };

  const handleTimeChange = (e) => {
    setSelectedTime(e.target.value);
    if (onSelect) onSelect(selectedDate, e.target.value);
  };

  const availableDates = availability?.map(a => a.date) || [];
  const availableTimes = availability?.find(a => a.date === selectedDate)?.slots || [];

  return (
    <div className="calendar">
      <label>
        Select Date:
        <select value={selectedDate} onChange={handleDateChange}>
          <option value="">-- Select Date --</option>
          {availableDates.map((date) => (
            <option key={date} value={date}>{date}</option>
          ))}
        </select>
      </label>

      {selectedDate && (
        <label>
          Select Time:
          <select value={selectedTime} onChange={handleTimeChange}>
            <option value="">-- Select Time --</option>
            {availableTimes.map((time, index) => (
              <option key={index} value={time}>{time}</option>
            ))}
          </select>
        </label>
      )}

      {selectedDate && selectedTime && (
        <p>Selected: {selectedDate} at {selectedTime}</p>
      )}
    </div>
  );
}

export default Calendar;

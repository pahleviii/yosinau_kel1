import React, { useState } from "react";
import "./StudyCalendar.css";

function StudyCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

  // Data aktivitas belajar (bisa diganti dengan data dari backend)
  const activities = {
    "2025-12-10": [
      { time: "09:00", title: "Kuis Kata Benda", type: "quiz", status: "completed" },
      { time: "14:00", title: "Membaca Materi Unit 2", type: "lesson", status: "completed" },
    ],
    "2025-12-11": [
      { time: "10:00", title: "Tugas Menulis Paragraf", type: "assignment", status: "pending" },
      { time: "15:00", title: "Live Session Guru", type: "meeting", status: "upcoming" },
    ],
    "2025-12-15": [
      { time: "09:00", title: "Ujian Tengah Semester", type: "exam", status: "upcoming" },
    ],
  };

  // Get days in month
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);

  // Format date to YYYY-MM-DD
  const formatDate = (day) => {
    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const dayStr = String(day).padStart(2, "0");
    return `${year}-${month}-${dayStr}`;
  };

  // Check if date has activities
  const hasActivity = (day) => {
    const dateStr = formatDate(day);
    return activities[dateStr] && activities[dateStr].length > 0;
  };

  // Navigate months
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Handle date click
  const handleDateClick = (day) => {
    const dateStr = formatDate(day);
    setSelectedDate(dateStr);
  };

  // Get month name
  const monthNames = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  const today = new Date();
  const isToday = (day) => {
    return (
      day === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    );
  };

  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <button onClick={prevMonth} className="calendar-nav-btn">
          ← 
        </button>
        <h3>
          {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h3>
        <button onClick={nextMonth} className="calendar-nav-btn">
          →
        </button>
      </div>

      {/* Days of week */}
      <div className="calendar-weekdays">
        {["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"].map((day) => (
          <div key={day} className="weekday">
            {day}
          </div>
        ))}
      </div>

      {/* Calendar days */}
      <div className="calendar-days">
        {/* Empty cells for days before month starts */}
        {Array.from({ length: startingDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} className="calendar-day empty"></div>
        ))}

        {/* Days of the month */}
        {Array.from({ length: daysInMonth }).map((_, index) => {
          const day = index + 1;
          const dateStr = formatDate(day);
          const hasAct = hasActivity(day);

          return (
            <div
              key={day}
              className={`calendar-day ${isToday(day) ? "today" : ""} ${
                hasAct ? "has-activity" : ""
              } ${selectedDate === dateStr ? "selected" : ""}`}
              onClick={() => handleDateClick(day)}
            >
              <span className="day-number">{day}</span>
              {hasAct && <div className="activity-dot"></div>}
            </div>
          );
        })}
      </div>

      {/* Activity details for selected date */}
      {selectedDate && activities[selectedDate] && (
        <div className="activity-details">
          <h4>📅 Aktivitas - {selectedDate}</h4>
          <div className="activity-list">
            {activities[selectedDate].map((activity, index) => (
              <div key={index} className={`activity-item ${activity.type}`}>
                <span className="activity-time">{activity.time}</span>
                <div className="activity-info">
                  <p className="activity-title">{activity.title}</p>
                  <span className={`activity-status ${activity.status}`}>
                    {activity.status === "completed" && "✅ Selesai"}
                    {activity.status === "pending" && "⏳ Pending"}
                    {activity.status === "upcoming" && "📢 Akan Datang"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="calendar-legend">
        <div className="legend-item">
          <div className="legend-dot quiz"></div>
          <span>Kuis</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot lesson"></div>
          <span>Materi</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot assignment"></div>
          <span>Tugas</span>
        </div>
        <div className="legend-item">
          <div className="legend-dot exam"></div>
          <span>Ujian</span>
        </div>
      </div>
    </div>
  );
}

export default StudyCalendar;

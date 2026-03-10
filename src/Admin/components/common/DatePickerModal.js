import React, { useState, useRef, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import "../../assets/styles/CRMFilterModal.css";

export default function DatePickerModal({
  isVisible,
  onClose,
  onSave,
  initialDate = "",
  pickerPosition = { top: 0, left: 0, width: 0 }
}) {
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedMonthIdx, setSelectedMonthIdx] = useState(0);
  const [selectedYearIdx, setSelectedYearIdx] = useState(0);

  const months = [
    "Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
  ];

  const startYear = 2015;
  const endYear = new Date().getFullYear() + 20;
  const years = Array.from(
    { length: endYear - startYear + 1 },
    (_, i) => (startYear + i).toString()
  );

  // ✅ Function to calculate days in month with leap year
  const getDaysInMonth = (monthIdx, year) => {
    return new Date(year, monthIdx + 1, 0).getDate();
  };

  // ✅ Memoized days array based on selected month + year
  const days = useMemo(() => {
    const y = parseInt(years[selectedYearIdx] || new Date().getFullYear());
    const m = selectedMonthIdx >= 0 ? selectedMonthIdx : new Date().getMonth();
    const totalDays = getDaysInMonth(m, y);

    // clamp selected day if overflow (e.g., 31 Jan → Feb → 28)
    if (selectedDayIdx >= totalDays) {
      setSelectedDayIdx(totalDays - 1);
    }

    return Array.from({ length: totalDays }, (_, i) =>
      (i + 1).toString().padStart(2, "0")
    );
  }, [selectedMonthIdx, selectedYearIdx, years, selectedDayIdx]);

  const dayRef = useRef(null);
  const monthRef = useRef(null);
  const yearRef = useRef(null);

  // Initialize with initial date or today
  useEffect(() => {
    if (!isVisible) return;

    let dayIdx, monthIdx, yearIdx;

    if (initialDate) {
      const [d, m, y] = initialDate.split(" ");
      dayIdx = parseInt(d, 10) - 1;
      monthIdx = months.indexOf(m);
      yearIdx = years.indexOf(y);
    } else {
      const today = new Date();
      const d = today.getDate().toString().padStart(2, "0");
      const m = months[today.getMonth()];
      const y = today.getFullYear().toString();
      dayIdx = parseInt(d, 10) - 1;
      monthIdx = months.indexOf(m);
      yearIdx = years.indexOf(y);
    }

    setSelectedDayIdx(dayIdx >= 0 ? dayIdx : 0);
    setSelectedMonthIdx(monthIdx >= 0 ? monthIdx : 0);
    setSelectedYearIdx(yearIdx >= 0 ? yearIdx : 0);
  }, [isVisible, initialDate, months, years]);

  const ITEM_HEIGHT = 40;

  // 📅 scroll to selected index when opening date picker
  useEffect(() => {
    if (!isVisible) return;

    const scrollToIndex = (ref, index) => {
      if (!ref.current) return;
      ref.current.scrollTop = index * ITEM_HEIGHT;
    };

    requestAnimationFrame(() => {
      scrollToIndex(dayRef, selectedDayIdx);
      scrollToIndex(monthRef, selectedMonthIdx);
      scrollToIndex(yearRef, selectedYearIdx);
    });
  }, [isVisible, selectedDayIdx, selectedMonthIdx, selectedYearIdx]);

  let scrollTimeout = null;

  const handleScroll = (ref, setIndex, itemCount) => {
    if (!ref.current) return;
    const { scrollTop } = ref.current;
    const index = Math.round(scrollTop / ITEM_HEIGHT);

    if (index >= 0 && index < itemCount) {
      setIndex(index);
    }

    if (scrollTimeout) clearTimeout(scrollTimeout);

    scrollTimeout = setTimeout(() => {
      if (!ref.current) return;
      const snapIndex = Math.round(ref.current.scrollTop / ITEM_HEIGHT);
      const clamped = Math.max(0, Math.min(snapIndex, itemCount - 1));

      ref.current.scrollTo({
        top: clamped * ITEM_HEIGHT,
        behavior: "smooth",
      });

      setIndex(clamped);
    }, 150);
  };

  const handleSaveDate = () => {
    const day = days[selectedDayIdx] ?? days[0];
    const month = months[selectedMonthIdx] ?? months[0];
    const year = years[selectedYearIdx] ?? years[0];
    const picked = `${day} ${month} ${year}`;
    onSave(picked);
  };

  if (!isVisible) return null;

  return createPortal(
    <>
      {/* 🔹 Full-page transparent dark background */}
      <div
        className="datepicker-fullscreen"
        onClick={onClose}
      ></div>

      {/* 🔹 Date picker */}
      <div
        className="datepicker-overlay"
        style={{
          top: `${pickerPosition.top}px`,
          left: `${pickerPosition.left}px`,
          width: pickerPosition.width,
          position: "fixed",
        }}
      >
        <div className="datepicker-box">
          <div className="selection-line m-3"></div>

          {/* Day */}
          <div
            className="datepicker-col"
            ref={dayRef}
            onScroll={() =>
              handleScroll(dayRef, setSelectedDayIdx, days.length)
            }
          >
            <div className="datepicker-item spacer"></div>
            {days.map((d, i) => (
              <div
                key={i}
                className={`datepicker-item ${
                  i === selectedDayIdx ? "selected" : ""
                }`}
              >
                {d}
              </div>
            ))}
            <div className="datepicker-item spacer"></div>
          </div>

          {/* Month */}
          <div
            className="datepicker-col"
            ref={monthRef}
            onScroll={() =>
              handleScroll(monthRef, setSelectedMonthIdx, months.length)
            }
          >
            <div className="datepicker-item spacer"></div>
            {months.map((m, i) => (
              <div
                key={i}
                className={`datepicker-item ${
                  i === selectedMonthIdx ? "selected" : ""
                }`}
              >
                {m}
              </div>
            ))}
            <div className="datepicker-item spacer"></div>
          </div>

          {/* Year */}
          <div
            className="datepicker-col"
            ref={yearRef}
            onScroll={() =>
              handleScroll(yearRef, setSelectedYearIdx, years.length)
            }
          >
            <div className="datepicker-item spacer"></div>
            {years.map((y, i) => (
              <div
                key={i}
                className={`datepicker-item ${
                  i === selectedYearIdx ? "selected" : ""
                }`}
              >
                {y}
              </div>
            ))}
            <div className="datepicker-item spacer"></div>
          </div>

          <div className="datepicker-actions">
            <button
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="save-btn" onClick={handleSaveDate}>
              Save
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}

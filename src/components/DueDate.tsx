import { useEffect, useState } from "react";
import { getDueDays } from "../dates";

interface DueDateProps {
  date: Date;
}

export function DueDate({ date }: DueDateProps) {
  const [dateNumber, setDateNumber] = useState(getDueDays(date));
  useEffect(() => {
    setDateNumber(getDueDays(date));
    const interval = setInterval(() => {
      setDateNumber(getDueDays(date));
    }, 60000);
    return () => {
      clearInterval(interval);
    };
  }, [date]);
  if (dateNumber < 0) {
    return "overdue";
  } else {
    return `due in ${dateNumber} days`;
  }
}

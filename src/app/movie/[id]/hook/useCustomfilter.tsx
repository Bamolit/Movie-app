"use client";
import { useState } from "react";

export const useCustomfilter = () => {
  const [date, setDate] = useState<number | null>(0);
  const [time, setTime] = useState<string>("");
  const [seat, setSeat] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const handleDate = (value: number | null) => {
    setDate(value);
    setTime("");
    setSeat([]);
  };

  const handleTime = (value: string) => {
    setTime(value);
    setSeat([]);
  };

  const handleSeat = (value: string[]) => {
    setSeat(value);
  };

  const toggleOpen = () => {
    setIsOpen((open) => !open);
  };

  return {
    handleDate,
    handleSeat,
    handleTime,
    toggleOpen,
    time,
    seat,
    isOpen,
    date,
  };
};

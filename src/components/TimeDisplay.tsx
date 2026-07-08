"use client";
import { useEffect, useState } from 'react';

export const TimeDisplay = () => {
  const [time, setTime] = useState('');
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return <div className="text-4xl font-bold">{time}</div>;
};



















"use client";
import React, { useState, useEffect } from 'react';

export const DateDisplay = () => {
  const [date, setDate] = useState('');
  useEffect(() => {
    const today = new Date().toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    const timer = setTimeout(() => {
        setDate(today);
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  return <div className="text-sm text-muted-foreground">{date}</div>;
};


















import React from 'react';

export const VoiceVisualizer = ({ isRecording }: { isRecording: boolean }) => {
  if (!isRecording) return null;

  return (
    <div className="flex items-center gap-1 p-2">
      <div className="text-red-500 font-bold text-xs">● KAYDEDİYOR</div>
      <div className="flex items-end gap-0.5 h-4">
        {[1, 2, 3, 2, 1].map((h, i) => (
          <div
            key={i}
            className="w-1 bg-red-500 animate-pulse"
            style={{ height: `${h * 20}%` }}
          />
        ))}
      </div>
    </div>
  );
};



















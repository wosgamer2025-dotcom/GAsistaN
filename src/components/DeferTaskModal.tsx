import React, { useState } from 'react';
import { Modal } from '@/ui/Modal';
import { Button } from '@/ui/Button';
import { Input } from '@/ui/Input';

export const DeferTaskModal = ({ isOpen, onClose, onDefer }: { isOpen: boolean, onClose: () => void, onDefer: (reason: string, newDate: string) => void }) => {
  const [reason, setReason] = useState('');
  const [newDate, setNewDate] = useState('');

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-xl font-bold mb-4">Görevi Ertele</h2>
      <select className="w-full p-2 border rounded mb-4" onChange={(e) => setNewDate(e.target.value)}>
        <option value="">Erteleme Süresi</option>
        <option value="15m">15 Dakika</option>
        <option value="30m">30 Dakika</option>
        <option value="1h">1 Saat</option>
        <option value="tomorrow">Yarın</option>
        <option value="week">Haftaya</option>
      </select>
      <Input placeholder="Erteleme sebebi" value={reason} onChange={(e) => setReason(e.target.value)} className="mb-4" />
      <div className="flex gap-2">
        <Button onClick={() => onDefer(reason, newDate)}>Ertele</Button>
        <Button variant="outline" onClick={onClose}>İptal</Button>
      </div>
    </Modal>
  );
};



















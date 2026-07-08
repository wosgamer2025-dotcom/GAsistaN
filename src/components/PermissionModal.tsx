import React from 'react';
import { Modal } from '@/ui/Modal';
import { Button } from '@/ui/Button';

export const PermissionModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2 className="text-xl font-bold">Mikrofon İzni Gerekli</h2>
      <p className="my-4">G Asistan&apos;ın sesle görev ekleyebilmesi için mikrofonunuza erişmesi gerekiyor.</p>
      <Button onClick={onClose}>Tamam</Button>
    </Modal>
  );
};



















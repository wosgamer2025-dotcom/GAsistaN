import React from 'react';
import { Modal } from '@/ui/Modal';
import { Button } from '@/ui/Button';


export const ConflictResolutionModal = ({ isOpen, onClose, onResolve }: { isOpen: boolean, onClose: () => void, onResolve: (choice: 'local' | 'remote') => void }) => {
    return (
        <Modal isOpen={isOpen} onClose={onClose}>
            <h2 className='text-lg font-bold'>Çakışma Algılandı</h2>
            <p>Yerel sürüm ile sunucu sürümü farklı. Hangisini tutmak istersin?</p>
            <div className='flex gap-2 mt-4'>
                <Button onClick={() => onResolve('local')}>Yereli Tut</Button>
                <Button onClick={() => onResolve('remote')}>Sunucuyu Tut</Button>
            </div>
        </Modal>
    );
};



















import React, { useState } from 'react';
import { Button } from '@/ui/Button';


export const CalendarSelector = () => {
    const [selected, setSelected] = useState('primary');
    
    return (
        <div className="p-4 border rounded">
            <h3 className="font-bold mb-2">Takvim Seç</h3>
            <select value={selected} onChange={(e) => setSelected(e.target.value)} className="w-full p-2 border rounded">
                <option value="primary">Ana Takvim</option>
                <option value="work">İş Takvimi</option>
            </select>
        </div>
    );
};



















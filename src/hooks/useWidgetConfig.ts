"use client";
import { useState, useEffect } from 'react';
import { get, set } from 'idb-keyval';
import { getTasks, saveTask, saveTasks, deleteTask } from '@/lib/taskStorage';


export const useWidgetConfig = () => {
    
    const [config, setConfig] = useState<{ 
        visibleWidgets: string[],
        order: string[],
        sizes: Record<string, 'small' | 'large'>
    }>({ 
        visibleWidgets: ['today', 'calendar'],
        order: ['today', 'calendar'],
        sizes: { today: 'small', calendar: 'large' }
    });

    useEffect(() => {
        get('widgetConfig').then(c => c && setConfig(c));
    }, []);

    const toggleWidget = async (id: string) => {
        const newVisible = config.visibleWidgets.includes(id) 
            ? config.visibleWidgets.filter(w => w !== id)
            : [...config.visibleWidgets, id];
        
        const newConfig = { ...config, visibleWidgets: newVisible };
        setConfig(newConfig);
        await set('widgetConfig', newConfig);
    };
    const reorderWidget = async (id: string, newIndex: number) => {
        const newOrder = [...config.order];
        const oldIndex = newOrder.indexOf(id);
        if (oldIndex > -1) {
            newOrder.splice(oldIndex, 1);
        }
        newOrder.splice(newIndex, 0, id);
        const newConfig = { ...config, order: newOrder };
        setConfig(newConfig);
        await set('widgetConfig', newConfig);
    };

    
    const cacheWidgetState = (config: any) => {
        localStorage.setItem('widgetCache', JSON.stringify(config));
    };

    return { config, toggleWidget, reorderWidget };
};



















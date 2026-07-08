"use client";
import { useNetworkStatus } from '@/hooks/useNetworkStatus';


export const OfflineIndicator = () => {
    const isOnline = useNetworkStatus();
    if (isOnline) return null;
    return (
        <div className='fixed bottom-4 right-4 bg-red-500 text-white p-2 rounded shadow'>
            Offline Mod
        </div>
    );
};



















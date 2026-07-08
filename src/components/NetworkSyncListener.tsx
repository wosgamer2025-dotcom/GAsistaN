"use client";
import { useEffect } from 'react';
import { useNetworkStatus } from '@/hooks/useNetworkStatus';
import { processOfflineQueue } from '@/lib/offlineManager';

export const NetworkSyncListener = () => {
  const isOnline = useNetworkStatus();

  useEffect(() => {
    
    if (isOnline) {
      processOfflineQueue();
    }
  }, [isOnline]);

  return null;
};



















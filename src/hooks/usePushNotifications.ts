import { useState } from 'react';
import { set } from 'idb-keyval';
import { toast } from 'sonner';

export const usePushNotifications = () => {
  const [isSubscribed, setIsSubscribed] = useState(false);

  const requestPermission = async () => {
    
    const permission = await Notification.requestPermission();
    if (permission === 'granted') {
      toast.success('Bildirimlere izin verildi.');
      subscribe();
    } else {
      toast.error('Bildirim izni reddedildi.');
    }
  };

// ...
  const subscribe = async () => {
    
    const mockToken = 'mock-push-token-' + crypto.randomUUID();
    
    
    
    const deviceInfo = {
        token: mockToken,
        userAgent: navigator.userAgent,
        platform: navigator.platform
    };
    
    await set('pushToken', deviceInfo);
    console.log('Push cihaz bilgisi saklandı:', deviceInfo);
    setIsSubscribed(true);
    toast.success('Bildirimlere abone olundu.');
  };
// ...

  return { requestPermission, isSubscribed };
};



















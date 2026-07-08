import React from 'react';
import { EmptyState } from '@/ui/EmptyState';
import { WifiOff } from 'lucide-react';

const OfflinePage = () => {
  return (
    <div className="flex h-screen flex-col items-center justify-center p-8 text-center">
      <EmptyState
        icon={<WifiOff size={48} className="mx-auto text-muted-foreground mb-4" />}
        title="İnternet Bağlantısı Yok"
        description="Çevrimdışı olduğunuz için bu sayfa görüntülenemiyor. Lütfen internet bağlantınızı kontrol edin."
      />
    </div>
  );
};

export default OfflinePage;





















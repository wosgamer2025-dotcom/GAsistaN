import { useEffect, useState } from 'react';
import { get } from 'idb-keyval';
import { useRouter } from 'next/navigation';

export function useOnboardingCheck() {
  const [isOnboardingCompleted, setIsOnboardingCompleted] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    const checkOnboarding = async () => {
      try {
        const completed = await get<boolean>('onboardingCompleted');
        if (!completed) {
          setIsOnboardingCompleted(false);
          router.push('/onboarding/welcome');
        } else {
          setIsOnboardingCompleted(true);
        }
      } catch (error) {
        console.error('Onboarding kontrol hatası:', error);
      }
    };
    checkOnboarding();
  }, [router]);

  return { isOnboardingCompleted };
}



















import { get, set, del } from 'idb-keyval';

export const saveOnboardingData = async (key: string, data: any) => {
  await set(key, data);
};

export const getOnboardingData = async (key: string) => {
  return await get(key);
};

export const markOnboardingCompleted = async () => {
  await set('onboardingCompleted', true);
};

export const resetOnboarding = async () => {
  await del('onboardingCompleted');
};






















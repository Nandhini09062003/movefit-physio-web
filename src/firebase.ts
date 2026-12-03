const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const initializeAnalytics = async () => {
  const [appModule, analyticsModule] = await Promise.all([
    import("firebase/app"),
    import("firebase/analytics"),
  ]);
  const app = appModule.initializeApp(firebaseConfig);
  const isAnalyticsSupported = await analyticsModule.isSupported();

  return isAnalyticsSupported ? analyticsModule.getAnalytics(app) : null;
};

export const analyticsPromise = new Promise<Awaited<ReturnType<typeof initializeAnalytics>>>((resolve, reject) => {
  const startAnalytics = () => {
    void initializeAnalytics().then(resolve, reject);
  };

  if (typeof window.requestIdleCallback === "function") {
    window.requestIdleCallback(startAnalytics, { timeout: 2000 });
  } else {
    window.setTimeout(startAnalytics, 1000);
  }
});
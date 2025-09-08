// auto-generated Firebase web config
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyDQfRFQ88yYEsG8cwb6V9tTOiEDZukYut8",
  authDomain: "library-management-syste-92751.firebaseapp.com",
  projectId: "library-management-syste-92751",
  storageBucket: "library-management-syste-92751.firebasestorage.app",
  messagingSenderId: "717807362297",
  appId: "1:717807362297:web:e8c79a6b25553f20c24228",
  measurementId: "G-KW1EGYNFR9"
};

const app = initializeApp(firebaseConfig);
let analytics;
try { analytics = getAnalytics(app); } catch (_) {}

export const auth = getAuth(app);
export default app;

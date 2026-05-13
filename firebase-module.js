// firebase-module.js  (hosted externally, type="module")
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import { getAnalytics, logEvent } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-analytics.js';

const firebaseConfig = {
    apiKey: "AIzaSyDAeEWJdIU1bjthDwH9yq0pHs5CKFaTA_4",
    authDomain: "mudiv-testing.firebaseapp.com",
    projectId: "mudiv-testing",
    storageBucket: "mudiv-testing.firebasestorage.app",
    messagingSenderId: "195384980003",
    appId: "1:195384980003:web:9bdf3d4b26b3c88e6f7796",
    measurementId: "G-YG0YXZHT6T"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Listen for custom events dispatched from PlayCanvas
document.addEventListener('firebaseLogEvent', (e) => {
  const { eventName, eventParams } = e.detail;
  logEvent(analytics, eventName, eventParams || {});
  console.log('Firebase event logged:', eventName);
});
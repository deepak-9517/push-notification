importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBiRBQuj8l26kwncZQQYGSrZDk5b_HO298",
  authDomain: "push-notification-3b894.firebaseapp.com",
  projectId: "push-notification-3b894",
  messagingSenderId: "834805423922",
  appId: "1:834805423922:web:b1e5949498e4672ac9812b",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("Background message received:", payload);

  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
  });
}); 

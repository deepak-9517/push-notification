"use client";
import { useEffect } from "react";
import { getToken, onMessage } from "firebase/messaging";
import { messaging } from "./firebase";

export default function Home() {
  // useEffect(() => {
  //   // 1️⃣ Register service worker
  //   if ("serviceWorker" in navigator) {
  //     navigator.serviceWorker.register("/firebase-messaging-sw.js").then(() => {
  //       console.log("Service Worker registered");
  //     });
  //   }
  // }, []);

  useEffect(() => {
    try {
      if (!messaging) return;

      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          getToken(messaging, {
            vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY,
          })
            .then((currentToken) => {
              if (currentToken) {
                console.log("FCM Token:", currentToken);

                // 👉 Send this token to your backend
              } else {
                console.log("No registration token available");
              }
            })
            .catch((err) => {
              console.log("Error getting token", err);
            });
        }
      });
    } catch (error) {
      console.log("Error in useEffect:", error);
    }
  }, []);

  useEffect(() => {
    onMessage(messaging, (payload) => {
      console.log("📩 Foreground message:", payload);

      alert(`${payload.notification.title}\n${payload.notification.body}`);
    });
  }, []);

  return <h1>Next.js Firebase Notifications</h1>;
}


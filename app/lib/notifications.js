// lib/notifications.js

// Demander la permission de notification
export function requestNotificationPermission() {
  if ("Notification" in window && Notification.permission !== "granted") {
    Notification.requestPermission();
  }
}

// Afficher une notification locale
export function notify(title, options) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification(title, options);
  }
}

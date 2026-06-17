const BASE_URL =
  "http://4.224.186.213/evaluation-service/notifications";

export async function fetchNotifications() {
  return {
    notifications: [
      {
        id: 1,
        Type: "Placement",
        Message: "TCS interview scheduled tomorrow",
        Timestamp: "2026-06-17"
      },
      {
        id: 2,
        Type: "Event",
        Message: "Hackathon registration opened",
        Timestamp: "2026-06-17"
      }
    ]
  };
}
import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";

export function useNotifications(page, filter) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const loadNotifications = async () => {
      try {
        setLoading(true);

        const data = await fetchNotifications(
          page,
          10,
          filter
        );

        setNotifications(data.notifications || []);

        setTotalPages(
          Math.ceil((data.notifications?.length || 0) / 10)
        );
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadNotifications();
  }, [page, filter]);

  return {
    notifications,
    totalPages,
    loading,
    error,
  };
}
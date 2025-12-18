import React, { useState, useEffect } from "react";
import "./NotificationCenter.css";

function NotificationCenter() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "achievement",
      icon: "🏆",
      title: "Achievement Unlocked!",
      message: "Kamu mendapatkan badge 'Quiz Master'",
      timestamp: "2 menit yang lalu",
      isRead: false,
    },
    {
      id: 2,
      type: "quiz",
      icon: "📝",
      title: "Kuis Baru Tersedia",
      message: "Kuis 'Kata Kerja dalam Kalimat' sudah bisa dikerjakan",
      timestamp: "15 menit yang lalu",
      isRead: false,
    },
    {
      id: 3,
      type: "comment",
      icon: "💬",
      title: "Komentar Baru",
      message: "Dr. Sarah membalas komentarmu di artikel",
      timestamp: "1 jam yang lalu",
      isRead: false,
    },
    {
      id: 4,
      type: "material",
      icon: "📚",
      title: "Materi Baru",
      message: "Materi 'Menulis Paragraf Pendek' telah ditambahkan",
      timestamp: "3 jam yang lalu",
      isRead: true,
    },
    {
      id: 5,
      type: "reminder",
      icon: "⏰",
      title: "Pengingat",
      message: "Jangan lupa upload tugas minggu ini!",
      timestamp: "5 jam yang lalu",
      isRead: true,
    },
  ]);

  const [unreadCount, setUnreadCount] = useState(3);

  useEffect(() => {
    const count = notifications.filter((n) => !n.isRead).length;
    setUnreadCount(count);
  }, [notifications]);

  // Simulate real-time notification
  useEffect(() => {
    const interval = setInterval(() => {
      const newNotif = {
        id: Date.now(),
        type: "system",
        icon: "🔔",
        title: "Notifikasi Baru",
        message: "Sistem telah diperbarui dengan fitur baru!",
        timestamp: "Baru saja",
        isRead: false,
      };
      
      // Uncomment to enable auto notifications
      // setNotifications((prev) => [newNotif, ...prev]);
    }, 30000); // Every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleToggle = () => {
    setIsOpen(!isOpen);
  };

  const handleMarkAsRead = (id) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, isRead: true })));
  };

  const handleDeleteNotification = (id) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="notification-center">
      {/* Bell Icon Button */}
      <button className="notification-bell" onClick={handleToggle}>
        <span className="bell-icon">🔔</span>
        {unreadCount > 0 && (
          <span className="notification-badge">{unreadCount}</span>
        )}
      </button>

      {/* Notification Dropdown */}
      {isOpen && (
        <>
          <div className="notification-overlay" onClick={handleToggle}></div>
          <div className="notification-dropdown">
            {/* Header */}
            <div className="notification-header">
              <h3 className="notification-title">
                Notifikasi {unreadCount > 0 && `(${unreadCount})`}
              </h3>
              <div className="notification-header-actions">
                {unreadCount > 0 && (
                  <button
                    className="btn-mark-all-read"
                    onClick={handleMarkAllAsRead}
                  >
                    ✓ Tandai Semua
                  </button>
                )}
                {notifications.length > 0 && (
                  <button className="btn-clear-all" onClick={handleClearAll}>
                    🗑️
                  </button>
                )}
              </div>
            </div>

            {/* Notification List */}
            <div className="notification-list">
              {notifications.length === 0 ? (
                <div className="notification-empty">
                  <div className="empty-icon">🔕</div>
                  <p>Tidak ada notifikasi</p>
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`notification-item ${
                      !notif.isRead ? "unread" : ""
                    }`}
                    onClick={() => handleMarkAsRead(notif.id)}
                  >
                    <div className={`notif-icon ${notif.type}`}>
                      {notif.icon}
                    </div>
                    <div className="notif-content">
                      <div className="notif-title">{notif.title}</div>
                      <div className="notif-message">{notif.message}</div>
                      <div className="notif-timestamp">{notif.timestamp}</div>
                    </div>
                    {!notif.isRead && <div className="notif-unread-dot"></div>}
                    <button
                      className="btn-delete-notif"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteNotification(notif.id);
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {notifications.length > 5 && (
              <div className="notification-footer">
                <button className="btn-view-all">Lihat Semua Notifikasi</button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default NotificationCenter;

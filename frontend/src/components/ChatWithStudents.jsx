import React, { useState, useRef, useEffect } from "react";
import "./ChatWithStudents.css";

function ChatWithStudents() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef(null);

  // Mock data siswa
  const [students] = useState([
    {
      id: 1,
      name: "Dafa Ramadhan",
      avatar: "D",
      lastMessage: "Terima kasih Bu!",
      time: "10:30",
      unread: 2,
      online: true,
    },
    {
      id: 2,
      name: "Ayu Lestari",
      avatar: "A",
      lastMessage: "Saya sudah selesai mengerjakan",
      time: "09:15",
      unread: 0,
      online: true,
    },
    {
      id: 3,
      name: "Bima Prasetyo",
      avatar: "B",
      lastMessage: "Baik Bu, saya coba lagi",
      time: "Kemarin",
      unread: 1,
      online: false,
    },
    {
      id: 4,
      name: "Citra Dewi",
      avatar: "C",
      lastMessage: "Kapan deadline tugasnya Bu?",
      time: "Kemarin",
      unread: 0,
      online: false,
    },
  ]);

  // Mock data pesan
  const [messages, setMessages] = useState({
    1: [
      { id: 1, sender: "student", text: "Selamat pagi Bu! 👋", time: "10:20" },
      {
        id: 2,
        sender: "teacher",
        text: "Selamat pagi Dafa! Ada yang bisa Ibu bantu?",
        time: "10:22",
      },
      {
        id: 3,
        sender: "student",
        text: "Bu, saya mau tanya tentang tugas menulis kemarin",
        time: "10:25",
      },
      {
        id: 4,
        sender: "teacher",
        text: "Oh ya, silakan. Bagian mana yang ingin ditanyakan?",
        time: "10:26",
      },
      {
        id: 5,
        sender: "student",
        text: "Untuk paragraf pembuka, boleh pakai kalimat tanya tidak Bu?",
        time: "10:28",
      },
      {
        id: 6,
        sender: "teacher",
        text: "Boleh sekali Dafa! Justru bagus untuk menarik perhatian pembaca. Coba kamu buat kalimat tanya yang menarik ya 😊",
        time: "10:29",
      },
      { id: 7, sender: "student", text: "Terima kasih Bu!", time: "10:30" },
    ],
    2: [
      { id: 1, sender: "student", text: "Bu, tugasnya sudah saya upload", time: "09:10" },
      {
        id: 2,
        sender: "teacher",
        text: "Baik Ayu, nanti Ibu cek ya. Terima kasih 👍",
        time: "09:12",
      },
      {
        id: 3,
        sender: "student",
        text: "Saya sudah selesai mengerjakan",
        time: "09:15",
      },
    ],
    3: [
      {
        id: 1,
        sender: "teacher",
        text: "Bima, coba kerjakan lagi kuis kata kerja ya. Masih ada yang kurang tepat",
        time: "Kemarin",
      },
      {
        id: 2,
        sender: "student",
        text: "Baik Bu, saya coba lagi",
        time: "Kemarin",
      },
    ],
    4: [
      {
        id: 1,
        sender: "student",
        text: "Kapan deadline tugasnya Bu?",
        time: "Kemarin",
      },
    ],
  });

  const currentStudent = students.find((s) => s.id === selectedChat);
  const currentMessages = messages[selectedChat] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentMessages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const newMessage = {
      id: currentMessages.length + 1,
      sender: "teacher",
      text: messageText,
      time: new Date().toLocaleTimeString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages({
      ...messages,
      [selectedChat]: [...currentMessages, newMessage],
    });

    setMessageText("");
  };

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="chat-container">
      {/* Sidebar - Daftar Siswa */}
      <div className="chat-sidebar">
        <div className="chat-sidebar-header">
          <h2>💬 Chat Siswa</h2>
          <div className="search-box">
            <input
              type="text"
              placeholder="Cari siswa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="students-list">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              className={`student-item ${
                selectedChat === student.id ? "active" : ""
              }`}
              onClick={() => setSelectedChat(student.id)}
            >
              <div className="student-avatar-wrapper">
                <div className="student-avatar">{student.avatar}</div>
                {student.online && <div className="online-indicator"></div>}
              </div>
              <div className="student-info">
                <div className="student-name">{student.name}</div>
                <div className="student-last-message">{student.lastMessage}</div>
              </div>
              <div className="student-meta">
                <div className="message-time">{student.time}</div>
                {student.unread > 0 && (
                  <div className="unread-badge">{student.unread}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="chat-main">
        {/* Chat Header */}
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">{currentStudent?.avatar}</div>
            <div className="chat-user-info">
              <h3>{currentStudent?.name}</h3>
              <span className="status">
                {currentStudent?.online ? "🟢 Online" : "⚪ Offline"}
              </span>
            </div>
          </div>
          <div className="chat-header-actions">
            <button className="btn-icon" title="Info">
              ℹ️
            </button>
            <button className="btn-icon" title="More">
              ⋮
            </button>
          </div>
        </div>

        {/* Messages Area */}
        <div className="messages-area">
          {currentMessages.map((message) => (
            <div
              key={message.id}
              className={`message ${
                message.sender === "teacher" ? "message-sent" : "message-received"
              }`}
            >
              <div className="message-bubble">
                <p>{message.text}</p>
                <span className="message-time">{message.time}</span>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form className="chat-input-area" onSubmit={handleSendMessage}>
          <button type="button" className="btn-attachment">
            📎
          </button>
          <input
            type="text"
            className="message-input"
            placeholder="Ketik pesan..."
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
          />
          <button type="submit" className="btn-send">
            📤
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChatWithStudents;

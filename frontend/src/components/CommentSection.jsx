import React, { useState } from "react";
import "./CommentSection.css";

function CommentSection({ articleId }) {
  const [comments, setComments] = useState([
    {
      id: 1,
      user: {
        name: "Bima Prasetyo",
        avatar: "B",
        role: "Siswa",
      },
      text: "Artikel yang sangat membantu! Saya jadi lebih paham cara mengajar anak membaca dengan menyenangkan.",
      timestamp: "2 jam yang lalu",
      likes: 12,
      replies: [
        {
          id: 11,
          user: {
            name: "Dr. Sarah Wijaya",
            avatar: "S",
            role: "Penulis",
          },
          text: "Terima kasih Bima! Senang bisa membantu 😊",
          timestamp: "1 jam yang lalu",
          likes: 5,
        },
      ],
    },
    {
      id: 2,
      user: {
        name: "Ayu Lestari",
        avatar: "A",
        role: "Guru",
      },
      text: "Tips yang diberikan sangat praktis dan mudah diterapkan di kelas. Murid-murid saya jadi lebih aktif!",
      timestamp: "5 jam yang lalu",
      likes: 8,
      replies: [],
    },
    {
      id: 3,
      user: {
        name: "Citra Dewi",
        avatar: "C",
        role: "Orang Tua",
      },
      text: "Sebagai orang tua, artikel ini membuka wawasan saya. Terima kasih sudah berbagi!",
      timestamp: "1 hari yang lalu",
      likes: 15,
      replies: [],
    },
  ]);

  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);
  const [replyText, setReplyText] = useState("");
  const [sortBy, setSortBy] = useState("terbaru");

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      user: {
        name: "Kamu",
        avatar: "K",
        role: "Siswa",
      },
      text: newComment,
      timestamp: "Baru saja",
      likes: 0,
      replies: [],
    };

    setComments([comment, ...comments]);
    setNewComment("");
  };

  const handleAddReply = (commentId) => {
    if (!replyText.trim()) return;

    const reply = {
      id: Date.now(),
      user: {
        name: "Kamu",
        avatar: "K",
        role: "Siswa",
      },
      text: replyText,
      timestamp: "Baru saja",
      likes: 0,
    };

    setComments(
      comments.map((comment) =>
        comment.id === commentId
          ? { ...comment, replies: [...comment.replies, reply] }
          : comment
      )
    );

    setReplyText("");
    setReplyingTo(null);
  };

  const handleLikeComment = (commentId, isReply = false, parentId = null) => {
    if (isReply) {
      setComments(
        comments.map((comment) =>
          comment.id === parentId
            ? {
                ...comment,
                replies: comment.replies.map((reply) =>
                  reply.id === commentId
                    ? { ...reply, likes: reply.likes + 1 }
                    : reply
                ),
              }
            : comment
        )
      );
    } else {
      setComments(
        comments.map((comment) =>
          comment.id === commentId
            ? { ...comment, likes: comment.likes + 1 }
            : comment
        )
      );
    }
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (sortBy === "terbaru") return b.id - a.id;
    if (sortBy === "terpopuler") return b.likes - a.likes;
    return 0;
  });

  return (
    <div className="comment-section">
      {/* Header */}
      <div className="comment-header">
        <h3 className="comment-title">💬 Komentar ({comments.length})</h3>
        <select
          className="comment-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="terbaru">Terbaru</option>
          <option value="terpopuler">Terpopuler</option>
        </select>
      </div>

      {/* Add Comment Form */}
      <form className="comment-form" onSubmit={handleAddComment}>
        <div className="comment-input-wrapper">
          <div className="comment-avatar">K</div>
          <textarea
            className="comment-input"
            placeholder="Tulis komentar..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            rows="3"
          />
        </div>
        <div className="comment-form-actions">
          <button
            type="button"
            className="btn-cancel-comment"
            onClick={() => setNewComment("")}
          >
            Batal
          </button>
          <button type="submit" className="btn-post-comment">
            📤 Posting
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="comments-list">
        {sortedComments.map((comment) => (
          <div key={comment.id} className="comment-item">
            <div className="comment-avatar-large">{comment.user.avatar}</div>
            <div className="comment-content">
              <div className="comment-user">
                <span className="comment-user-name">{comment.user.name}</span>
                <span className="comment-user-role">{comment.user.role}</span>
                <span className="comment-timestamp">{comment.timestamp}</span>
              </div>
              <p className="comment-text">{comment.text}</p>
              <div className="comment-actions">
                <button
                  className="btn-like"
                  onClick={() => handleLikeComment(comment.id)}
                >
                  ❤️ {comment.likes}
                </button>
                <button
                  className="btn-reply"
                  onClick={() => setReplyingTo(comment.id)}
                >
                  💬 Balas
                </button>
              </div>

              {/* Reply Form */}
              {replyingTo === comment.id && (
                <div className="reply-form">
                  <div className="comment-input-wrapper">
                    <div className="comment-avatar-small">K</div>
                    <textarea
                      className="reply-input"
                      placeholder={`Balas ke ${comment.user.name}...`}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      rows="2"
                    />
                  </div>
                  <div className="reply-form-actions">
                    <button
                      type="button"
                      className="btn-cancel-reply"
                      onClick={() => {
                        setReplyingTo(null);
                        setReplyText("");
                      }}
                    >
                      Batal
                    </button>
                    <button
                      className="btn-post-reply"
                      onClick={() => handleAddReply(comment.id)}
                    >
                      Balas
                    </button>
                  </div>
                </div>
              )}

              {/* Replies */}
              {comment.replies.length > 0 && (
                <div className="replies-list">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="reply-item">
                      <div className="comment-avatar-small">
                        {reply.user.avatar}
                      </div>
                      <div className="reply-content">
                        <div className="comment-user">
                          <span className="comment-user-name">
                            {reply.user.name}
                          </span>
                          <span className="comment-user-role">
                            {reply.user.role}
                          </span>
                          <span className="comment-timestamp">
                            {reply.timestamp}
                          </span>
                        </div>
                        <p className="comment-text">{reply.text}</p>
                        <button
                          className="btn-like-small"
                          onClick={() =>
                            handleLikeComment(reply.id, true, comment.id)
                          }
                        >
                          ❤️ {reply.likes}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CommentSection;

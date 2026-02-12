import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "./EmployeeDashboard.css";

export default function EmployeeDashboard() {
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [expandedTask, setExpandedTask] = useState(null);
    const [commentInputs, setCommentInputs] = useState({});
    const [attachmentInputs, setAttachmentInputs] = useState({});

    useEffect(() => {
        loadTasks();
    }, [user]);

    const loadTasks = () => {
        const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        // Filter tasks assigned to this employee
        const userTasks = storedTasks.filter(t => t.assignee === user?.email);
        setTasks(userTasks);
    };

    const updateTaskStatus = (taskId, newStatus) => {
        const allTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        const updatedTasks = allTasks.map(t =>
            t.id === taskId ? { ...t, status: newStatus } : t
        );
        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        loadTasks();
    };

    const addComment = (taskId) => {
        const commentText = commentInputs[taskId] || "";
        if (!commentText.trim()) return;

        const allTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        const updatedTasks = allTasks.map(t => {
            if (t.id === taskId) {
                const comments = t.comments || [];
                return {
                    ...t,
                    comments: [...comments, {
                        id: Date.now(),
                        text: commentText,
                        author: user.name,
                        timestamp: new Date().toLocaleString()
                    }]
                };
            }
            return t;
        });

        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        setCommentInputs({ ...commentInputs, [taskId]: "" });
        loadTasks();
    };

    const addAttachment = (taskId, file) => {
        if (!file) {
            alert("Please select a file");
            return;
        }

        // Check file size (limit to 5MB for localStorage)
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (file.size > maxSize) {
            alert("File size must be less than 5MB");
            return;
        }

        // Read file and convert to base64
        const reader = new FileReader();
        reader.onload = (e) => {
            const allTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
            const updatedTasks = allTasks.map(t => {
                if (t.id === taskId) {
                    const attachments = t.attachments || [];
                    return {
                        ...t,
                        attachments: [...attachments, {
                            id: Date.now(),
                            name: file.name,
                            size: file.size,
                            type: file.type,
                            data: e.target.result, // base64 data
                            uploadedBy: user.name,
                            timestamp: new Date().toLocaleString()
                        }]
                    };
                }
                return t;
            });

            localStorage.setItem("tasks", JSON.stringify(updatedTasks));
            loadTasks();
        };

        reader.onerror = () => {
            alert("Error reading file");
        };

        reader.readAsDataURL(file);
    };

    const downloadAttachment = (attachment) => {
        // Create a download link for the file
        const link = document.createElement('a');
        link.href = attachment.data;
        link.download = attachment.name;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const removeAttachment = (taskId, attachmentId) => {
        const allTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        const updatedTasks = allTasks.map(t => {
            if (t.id === taskId) {
                return {
                    ...t,
                    attachments: (t.attachments || []).filter(a => a.id !== attachmentId)
                };
            }
            return t;
        });

        localStorage.setItem("tasks", JSON.stringify(updatedTasks));
        loadTasks();
    };

    const toggleExpand = (taskId) => {
        setExpandedTask(expandedTask === taskId ? null : taskId);
    };

    return (
        <div className="container animate-fade-in">
            <header className="dashboard-header">
                <div>
                    <h1>My Tasks</h1>
                    <p className="text-muted">Hello {user?.name}, here are your assignments</p>
                </div>
            </header>

            <div className="task-grid mt-8">
                {tasks.length > 0 ? tasks.map(task => (
                    <div key={task.id} className={`task-card glass ${expandedTask === task.id ? 'expanded' : ''}`}>
                        <div className="task-card-header">
                            <span className={`badge badge-${task.priority.toLowerCase()}`}>
                                {task.priority}
                            </span>
                            <span className="due-date">Due: {task.dueDate}</span>
                        </div>

                        <h3 className="task-title">{task.title}</h3>
                        <p className="task-desc">{task.description}</p>

                        <div className="task-actions">
                            <label>Status</label>
                            <select
                                className="input"
                                value={task.status}
                                onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                            >
                                <option>Pending</option>
                                <option>In-progress</option>
                                <option>Completed</option>
                            </select>
                        </div>

                        <button
                            className="btn btn-outline btn-sm mt-3"
                            onClick={() => toggleExpand(task.id)}
                        >
                            {expandedTask === task.id ? '▼ Hide Details' : '▶ Show Details'}
                        </button>

                        {expandedTask === task.id && (
                            <div className="task-details">
                                {/* Attachments Section */}
                                <div className="detail-section">
                                    <h4>📎 Attachments ({(task.attachments || []).length})</h4>

                                    <div className="attachment-input">
                                        <input
                                            type="file"
                                            className="input"
                                            id={`file-input-${task.id}`}
                                            onChange={(e) => {
                                                const file = e.target.files[0];
                                                if (file) {
                                                    addAttachment(task.id, file);
                                                    e.target.value = ''; // Reset input
                                                }
                                            }}
                                        />
                                        <label htmlFor={`file-input-${task.id}`} className="btn btn-primary btn-sm">
                                            Choose File
                                        </label>
                                    </div>

                                    <div className="attachments-list">
                                        {(task.attachments || []).map(attachment => (
                                            <div key={attachment.id} className="attachment-item">
                                                <div className="attachment-info">
                                                    <span className="attachment-name">
                                                        📄 {attachment.name}
                                                        {attachment.size && (
                                                            <span className="file-size">
                                                                ({(attachment.size / 1024).toFixed(1)} KB)
                                                            </span>
                                                        )}
                                                    </span>
                                                    <span className="attachment-meta">
                                                        by {attachment.uploadedBy} • {attachment.timestamp}
                                                    </span>
                                                </div>
                                                <div className="attachment-actions">
                                                    {attachment.data && (
                                                        <button
                                                            className="btn-download"
                                                            onClick={() => downloadAttachment(attachment)}
                                                            title="Download file"
                                                        >
                                                            ⬇
                                                        </button>
                                                    )}
                                                    <button
                                                        className="btn-remove"
                                                        onClick={() => removeAttachment(task.id, attachment.id)}
                                                        title="Remove attachment"
                                                    >
                                                        ✕
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                        {(task.attachments || []).length === 0 && (
                                            <p className="text-muted text-sm">No attachments yet</p>
                                        )}
                                    </div>
                                </div>

                                {/* Comments Section */}
                                <div className="detail-section">
                                    <h4>💬 Comments ({(task.comments || []).length})</h4>

                                    <div className="comment-input">
                                        <textarea
                                            className="input"
                                            placeholder="Add a comment..."
                                            value={commentInputs[task.id] || ""}
                                            onChange={(e) => setCommentInputs({ ...commentInputs, [task.id]: e.target.value })}
                                            rows="3"
                                        />
                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => addComment(task.id)}
                                        >
                                            Post Comment
                                        </button>
                                    </div>

                                    <div className="comments-list">
                                        {(task.comments || []).map(comment => (
                                            <div key={comment.id} className="comment-item">
                                                <div className="comment-header">
                                                    <span className="comment-author">{comment.author}</span>
                                                    <span className="comment-time">{comment.timestamp}</span>
                                                </div>
                                                <p className="comment-text">{comment.text}</p>
                                            </div>
                                        ))}
                                        {(task.comments || []).length === 0 && (
                                            <p className="text-muted text-sm">No comments yet</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )) : (
                    <div className="glass p-12 text-center w-full">
                        <p className="text-muted">No tasks assigned to you yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

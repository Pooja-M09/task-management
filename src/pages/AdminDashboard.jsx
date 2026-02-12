import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

export default function AdminDashboard() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        setTasks(storedTasks);
    }, []);

    const metrics = {
        pending: tasks.filter(t => t.status === "Pending").length,
        inProgress: tasks.filter(t => t.status === "In-progress").length,
        completed: tasks.filter(t => t.status === "Completed").length,
    };

    return (
        <div className="container animate-fade-in">
            <header className="dashboard-header">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p className="text-muted">Manage company tasks and track progress</p>
                </div>
                <Link to="/create-task" className="btn btn-primary">
                    + New Task
                </Link>
            </header>

            <div className="metrics-grid">
                <div className="metric-card glass">
                    <span className="metric-label">Pending</span>
                    <span className="metric-value text-warning">{metrics.pending}</span>
                </div>
                <div className="metric-card glass">
                    <span className="metric-label">In Progress</span>
                    <span className="metric-value text-primary">{metrics.inProgress}</span>
                </div>
                <div className="metric-card glass">
                    <span className="metric-label">Completed</span>
                    <span className="metric-value text-accent">{metrics.completed}</span>
                </div>
                <div className="metric-card glass">
                    <span className="metric-label">Productivity</span>
                    <span className="metric-value">84%</span>
                </div>
            </div>

            <div className="task-section mt-8">
                <div className="flex justify-between items-center mb-6">
                    <h3>Recent Tasks</h3>
                    <Link to="/reports" className="btn btn-outline btn-sm">View Reports</Link>
                </div>

                <div className="glass overflow-hidden">
                    <table className="task-table">
                        <thead>
                            <tr>
                                <th>Task Title</th>
                                <th>Assignee</th>
                                <th>Priority</th>
                                <th>Due Date</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.length > 0 ? tasks.map(task => (
                                <tr key={task.id}>
                                    <td className="font-semibold">{task.title}</td>
                                    <td className="text-muted">{task.assignee}</td>
                                    <td>
                                        <span className={`badge badge-${task.priority.toLowerCase()}`}>
                                            {task.priority}
                                        </span>
                                    </td>
                                    <td className="text-muted">{task.dueDate}</td>
                                    <td>
                                        <span className={`status-dot status-${task.status.toLowerCase().replace(' ', '-')}`}></span>
                                        {task.status}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="text-center p-8 text-muted">No tasks found. Create one to get started.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

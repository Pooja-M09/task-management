import { useState, useEffect } from "react";
import "./Reports.css";

export default function Reports() {
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        setTasks(storedTasks);
    }, []);

    const metrics = {
        total: tasks.length,
        pending: tasks.filter(t => t.status === "Pending").length,
        inProgress: tasks.filter(t => t.status === "In-progress").length,
        completed: tasks.filter(t => t.status === "Completed").length,
    };

    const completionRate = metrics.total > 0 ? Math.round((metrics.completed / metrics.total) * 100) : 0;

    return (
        <div className="container animate-fade-in">
            <header className="dashboard-header">
                <div>
                    <h1>Reports & Analytics</h1>
                    <p className="text-muted">Detailed performance overview</p>
                </div>
            </header>

            <div className="grid-3 mt-8">
                <div className="report-card glass">
                    <h3>Completion Rate</h3>
                    <div
                        className="progress-circle"
                        style={{ background: `conic-gradient(var(--accent) ${completionRate}%, var(--border-color) 0)` }}
                    >
                        <span className="percentage">{completionRate}%</span>
                    </div>
                    <p className="text-muted text-center mt-4">of all assigned tasks are finished</p>
                </div>

                <div className="report-card glass col-span-2">
                    <h3>Status Breakdown</h3>
                    <div className="status-bars mt-8">
                        <div className="status-item">
                            <div className="flex justify-between mb-2">
                                <span>Completed</span>
                                <span>{metrics.completed}</span>
                            </div>
                            <div className="progress-bar-bg"><div className="progress-bar bg-accent" style={{ width: `${(metrics.completed / metrics.total) * 100}%` }}></div></div>
                        </div>
                        <div className="status-item mt-4">
                            <div className="flex justify-between mb-2">
                                <span>In Progress</span>
                                <span>{metrics.inProgress}</span>
                            </div>
                            <div className="progress-bar-bg"><div className="progress-bar bg-primary" style={{ width: `${(metrics.inProgress / metrics.total) * 100}%` }}></div></div>
                        </div>
                        <div className="status-item mt-4">
                            <div className="flex justify-between mb-2">
                                <span>Pending</span>
                                <span>{metrics.pending}</span>
                            </div>
                            <div className="progress-bar-bg"><div className="progress-bar bg-warning" style={{ width: `${(metrics.pending / metrics.total) * 100}%` }}></div></div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

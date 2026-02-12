import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Employees.css";

export default function Employees() {
    const [tasks, setTasks] = useState([]);
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        setTasks(storedTasks);

        // Get unique employees from tasks
        const uniqueEmployees = {};
        storedTasks.forEach(task => {
            if (task.assignee) {
                if (!uniqueEmployees[task.assignee]) {
                    uniqueEmployees[task.assignee] = {
                        email: task.assignee,
                        name: task.assignee.split('@')[0],
                        tasks: []
                    };
                }
                uniqueEmployees[task.assignee].tasks.push(task);
            }
        });

        setEmployees(Object.values(uniqueEmployees));
    }, []);

    const getEmployeeStats = (employeeTasks) => {
        return {
            total: employeeTasks.length,
            pending: employeeTasks.filter(t => t.status === "Pending").length,
            inProgress: employeeTasks.filter(t => t.status === "In-progress").length,
            completed: employeeTasks.filter(t => t.status === "Completed").length,
        };
    };

    return (
        <div className="container animate-fade-in">
            <header className="dashboard-header">
                <div>
                    <h1>Employees</h1>
                    <p className="text-muted">View all employees and their assigned tasks</p>
                </div>
                <Link to="/admin" className="btn btn-outline">
                    ← Back to Dashboard
                </Link>
            </header>

            {employees.length === 0 ? (
                <div className="glass p-12 text-center mt-8">
                    <p className="text-muted">No employees have been assigned tasks yet.</p>
                </div>
            ) : (
                <div className="employees-grid mt-8">
                    {employees.map((employee) => {
                        const stats = getEmployeeStats(employee.tasks);
                        return (
                            <div key={employee.email} className="employee-card glass">
                                <div className="employee-header">
                                    <div className="employee-avatar">
                                        {employee.name.charAt(0).toUpperCase()}
                                    </div>
                                    <div className="employee-info">
                                        <h3>{employee.name}</h3>
                                        <p className="text-muted">{employee.email}</p>
                                    </div>
                                </div>

                                <div className="employee-stats">
                                    <div className="stat-item">
                                        <span className="stat-label">Total Tasks</span>
                                        <span className="stat-value">{stats.total}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Pending</span>
                                        <span className="stat-value text-warning">{stats.pending}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">In Progress</span>
                                        <span className="stat-value text-primary">{stats.inProgress}</span>
                                    </div>
                                    <div className="stat-item">
                                        <span className="stat-label">Completed</span>
                                        <span className="stat-value text-accent">{stats.completed}</span>
                                    </div>
                                </div>

                                <div className="employee-tasks">
                                    <h4>Recent Tasks</h4>
                                    {employee.tasks.slice(0, 3).map((task) => (
                                        <div key={task.id} className="task-item">
                                            <div className="task-item-header">
                                                <span className="task-item-title">{task.title}</span>
                                                <span className={`badge badge-${task.priority.toLowerCase()}`}>
                                                    {task.priority}
                                                </span>
                                            </div>
                                            <div className="task-item-footer">
                                                <span className="task-item-date">{task.dueDate}</span>
                                                <span className="task-item-status">
                                                    <span className={`status-dot status-${task.status.toLowerCase().replace(' ', '-')}`}></span>
                                                    {task.status}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                    {employee.tasks.length > 3 && (
                                        <p className="text-muted text-center mt-2">
                                            +{employee.tasks.length - 3} more tasks
                                        </p>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

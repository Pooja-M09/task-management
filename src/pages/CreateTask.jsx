import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreateTask.css";

export default function CreateTask() {
    const navigate = useNavigate();
    const [taskData, setTaskData] = useState({
        title: "",
        description: "",
        priority: "Medium",
        dueDate: "",
        assignee: ""
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        const newTask = {
            ...taskData,
            id: Date.now(),
            status: "Pending",
            comments: []
        };
        tasks.push(newTask);
        localStorage.setItem("tasks", JSON.stringify(tasks));
        navigate("/admin");
    };

    return (
        <div className="container animate-fade-in">
            <div className="card glass p-8 mt-8">
                <h2>Create New Task</h2>
                <form onSubmit={handleSubmit} className="mt-6">
                    <div className="form-group">
                        <label>Task Title</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="e.g. Design Landing Page"
                            value={taskData.title}
                            onChange={(e) => setTaskData({ ...taskData, title: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea
                            className="input"
                            rows="4"
                            placeholder="Describe the task details..."
                            value={taskData.description}
                            onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
                        ></textarea>
                    </div>

                    <div className="grid-2">
                        <div className="form-group">
                            <label>Priority</label>
                            <select
                                className="input"
                                value={taskData.priority}
                                onChange={(e) => setTaskData({ ...taskData, priority: e.target.value })}
                            >
                                <option>Low</option>
                                <option>Medium</option>
                                <option>High</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Due Date</label>
                            <input
                                type="date"
                                className="input"
                                value={taskData.dueDate}
                                onChange={(e) => setTaskData({ ...taskData, dueDate: e.target.value })}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Assign to Employee</label>
                        <input
                            type="email"
                            className="input"
                            placeholder="employee@test.com"
                            value={taskData.assignee}
                            onChange={(e) => setTaskData({ ...taskData, assignee: e.target.value })}
                            required
                        />
                    </div>

                    <div className="flex justify-end gap-4 mt-8">
                        <button type="button" onClick={() => navigate("/admin")} className="btn btn-outline">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            Create Task
                        </button>
                    </div>
                </form>
            </div>

        </div>
    );
}

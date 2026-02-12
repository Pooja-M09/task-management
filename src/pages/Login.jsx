import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();
        setError("");

        // Admin credentials
        if (email === "admin@test.com") {
            if (password !== "admin123") {
                setError("Incorrect password");
                return;
            }
            login({ email, role: "admin", name: "Admin User" });
            navigate("/admin");
            return;
        }

        // Check if employee exists in assigned tasks
        const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
        const employeeTasks = tasks.filter(task => task.assignee === email);

        if (employeeTasks.length === 0) {
            setError("No account found. Only employees with assigned tasks can log in.");
            return;
        }

        if (!password) {
            setError("Please enter a password");
            return;
        }

        // Extract employee name from email
        const employeeName = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);

        login({ email, role: "employee", name: employeeName });
        navigate("/employee");
    };

    return (
        <div className="login-page">
            <div className="login-card glass animate-fade-in">
                <h2>Welcome Back</h2>
                <p className="login-subtitle">Sign in to manage your tasks</p>

                {error && (
                    <div className="error-message">
                        {error}
                    </div>
                )}

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            className="input"
                            placeholder="name@company.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            className="input"
                            placeholder="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="btn btn-primary w-full">
                        Sign In
                    </button>
                </form>

                <div className="login-footer">
                    <p><strong>Admin:</strong></p>
                    <p><code>admin@test.com</code> / <code>admin123</code></p>
                    <p className="mt-2"><strong>Employees:</strong></p>
                    <p className="text-muted" style={{ fontSize: '0.75rem' }}>
                        Use the email assigned to your tasks with any password
                    </p>
                </div>
            </div>
        </div>
    );
}

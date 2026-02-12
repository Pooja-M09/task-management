import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    if (!user) return null;

    return (
        <nav className="navbar glass">
            <div className="container nav-content">
                <Link to={user.role === 'admin' ? '/admin' : '/employee'} className="nav-logo">
                    Task<span>Master</span>
                </Link>

                <div className="nav-links">
                    {user.role === 'admin' ? (
                        <>
                            <Link to="/admin">Dashboard</Link>
                            <Link to="/create-task">New Task</Link>
                            <Link to="/employees">Employees</Link>
                            <Link to="/reports">Reports</Link>
                        </>
                    ) : (
                        <Link to="/employee">My Tasks</Link>
                    )}
                </div>

                <div className="nav-user">
                    <div className="user-info">
                        <span className="user-name">{user.name}</span>
                        <span className="user-role">{user.role}</span>
                    </div>
                    <button onClick={handleLogout} className="btn btn-outline btn-sm">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}

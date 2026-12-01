import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
    const { logout } = useAuth();

    return (
        <aside className="sidebar">
            {/* Brand */}
            <div className="sidebar-brand">
                <h2>TeamFlow</h2>
                <p>Workspace</p>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>

                <NavLink to="/dashboard">
                    My Tasks
                </NavLink>

                <NavLink to="/dashboard">
                    Create Task
                </NavLink>
            </nav>

            {/* Logout */}
            <div className="sidebar-bottom">
                <button onClick={logout}>
                    Logout
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
const Sidebar = () => {
    const { logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section>
            <button
                className="mobile-menu-btn"
                onClick={() => setIsOpen(!isOpen)}
            >
                ☰
            </button>
            {isOpen && (
                    <div
                        className="sidebar-overlay"
                        onClick={() => setIsOpen(false)}
                    />
                )}
            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
            {/* Brand */}
            <div className="sidebar-brand">
                <h2>TeamFlow</h2>
                <p>Workspace</p>
            </div>

            {/* Navigation */}
            <nav className="sidebar-nav">
                <NavLink onClick={() => setIsOpen(false)} to="/dashboard" end>
                    Dashboard
                </NavLink>

                <NavLink onClick={() => setIsOpen(false)} to="/tasks" end >
                    My Tasks
                </NavLink>

                <NavLink onClick={() => setIsOpen(false)} to="/tasks/new">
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
        </section>
        
    );
};

export default Sidebar;
import { useAuth } from "../context/AuthContext";
import { useNavigate} from "react-router-dom";


const Navbar=()=>{
    const {user,logout}=useAuth();
    const navigate=useNavigate()

    const handleLogout=()=>{
        logout();
        navigate("/login")
    }
    return(
        <header className="dashboard-header">
            <div className="navbar-brand">
                <h1>TeamFlow</h1>
                <p>Manage your team's work, all in one place.</p>
            </div>

            <div className="navbar-user">
                <div className="user-info">
                    <span className="user-avatar">
                        {user?.username?.charAt(0).toUpperCase()}
                    </span>
                    <p>Welcome, {user?.username}</p>
                </div>

                <button className="logout-btn" onClick={handleLogout}>
                    Logout
                </button>
            </div>
        </header>
    )
}

export default Navbar;
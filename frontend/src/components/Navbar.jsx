import { useAuth } from "../context/useAuth";



const Navbar=()=>{
    const {user}=useAuth();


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

               
            </div>
        </header>
    )
}

export default Navbar;
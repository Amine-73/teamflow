import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="not-found">
            <div className="not-found-content">
                <h1>404</h1>
                <h2>Oops! Page not found</h2>
                <p>
                    The page you're looking for doesn't exist
                    or may have been moved.
                </p>

                <Link to="/dashboard" className="not-found-btn">
                    Back to Home
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
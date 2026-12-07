const Toast = ({ message, type = "success" }) => {
    if (!message) return null;

    return (
        <div className={`toast toast-${type}`} key={message}>
            <p>{message}</p>

            <div className="toast-progress">
                <div className="toast-progress-bar"></div>
            </div>
        </div>
    );
};

export default Toast;
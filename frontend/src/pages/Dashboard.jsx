
import "../App.css";
import { useOutletContext } from "react-router-dom";

const Dashboard = () => {
    const { tasks, loading, error } = useOutletContext();

    const totalTasks = tasks.length;

    const inprogressTasks = tasks.filter(
        (task) => task.status === "in-progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "done"
    ).length;

    const todoTasks = tasks.filter(
        (task) => task.status === "to-do"
    ).length;

    const highPriorityTasks = tasks.filter(
        (task) => task.priority === "high"
    ).length;

    const mediumPriorityTasks = tasks.filter(
        (task) => task.priority === "medium"
    ).length;

    const lowPriorityTasks = tasks.filter(
        (task) => task.priority === "low"
    ).length;

    const recentTasks = tasks.slice(0, 4);


    const completionRate = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

    return (
        <div className="dashboard-overview">

            <h2>Dashboard Overview</h2>

            {loading && <p>Loading tasks...</p>}
            {error && <p className="error-message">{error}</p>}

            {/* Statistics */}
            <section className="dashboard-stats">
                <div className="stat-card total-stat">
                    <h3>Total Tasks</h3>
                    <p>{totalTasks}</p>
                </div>

                <div className="stat-card progress-stat">
                    <h3>In Progress</h3>
                    <p>{inprogressTasks}</p>
                </div>

                <div className="stat-card completed-stat">
                    <h3>Completed</h3>
                    <p>{completedTasks}</p>
                </div>
            </section>

            {/* Task breakdown */}
            <section className="dashboard-analytics">
                <div className="analytics-card">
                    <h3>Tasks by Status</h3>
                    <div className="analytics-item">
                        <p>To Do</p>
                        <strong>{todoTasks}</strong>
                    </div>

                    <div className="analytics-item">
                        <p>In Progress</p>
                        <strong>{inprogressTasks}</strong>
                    </div>

                    <div className="analytics-item">
                        <p>Completed</p>
                        <strong>{completedTasks}</strong>
                    </div>
                </div>

                <div className="analytics-card">
                    <h3>Tasks by Priority</h3>
                    <div className="analytics-item">
                        <p>High</p>
                        <strong>{highPriorityTasks}</strong>
                    </div>

                    <div className="analytics-item">
                        <p>Medium</p>
                        <strong>{mediumPriorityTasks}</strong>
                    </div>

                    <div className="analytics-item">
                        <p>Low</p>
                        <strong>{lowPriorityTasks}</strong>
                    </div>
                </div>
                <div className="analytics-card">
                    <h3>Task Completion</h3>

                    <strong>{completionRate}%</strong>

                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${completionRate}%` }}
                        ></div>
                    </div>
                </div>
            </section>

            {/* Recent tasks */}
            <section className="recent-tasks">
                <div className="recent-tasks-header">
                    <h3>Recently Created Tasks</h3>
                    <span>Latest 4 tasks</span>
                </div>
                <div className="recent-tasks-list">
                    {/* Map through recentTasks here */}
                    {recentTasks.length===0 ? 
                    (<p>No tasks created yet.</p>)
                : (
                    recentTasks.map((task) => {
                        const dueDate = task.dueDate
                            ? String(task.dueDate).slice(0, 10)
                            : "";

                        const now = new Date();
                        const today = [
                            now.getFullYear(),
                            String(now.getMonth() + 1).padStart(2, "0"),
                            String(now.getDate()).padStart(2, "0")
                        ].join("-");

                        const isOverdue =
                            Boolean(dueDate) &&
                            task.status !== "done" &&
                            dueDate < today;

                        return (
                            <div className="recent-task-card" key={task._id}>
                                <div className="recent-task-info">
                                    <h4>{task.title}</h4>
                                    <p>
                                        {task.description || "No description provided."}
                                    </p>

                                    <div className={`task-due-date ${isOverdue ? "overdue" : ""}`}>
                                        {dueDate ? (
                                            <>
                                                <span>Due date: </span>
                                                <strong>
                                                    {new Date(`${dueDate}T00:00:00`).toLocaleDateString()}
                                                </strong>

                                                {isOverdue && (
                                                    <strong className="overdue-label">
                                                        Overdue
                                                    </strong>
                                                )}
                                            </>
                                        ) : (
                                            <span>No deadline set</span>
                                        )}
                                    </div>
                                </div>

                                <div className="recent-task-meta">
                                    <span className={`status-badge ${task.status}`}>
                                        {task.status}
                                    </span>

                                    <span className={`priority-badge ${task.priority}`}>
                                        {task.priority}
                                    </span>
                                </div>
                            </div>
                        );
                    })
                )}
                </div>

                
            </section>

        </div>
    );
};

export default Dashboard;

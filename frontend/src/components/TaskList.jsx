import { useState } from "react";
import { createPortal } from "react-dom";




function TaskList({
    tasks = [],
    totalTasks = 0,
    deleteTask,
    oneUpdatedTask,
    onUpdatePriority,
    onEditTask,
    deletingTaskId,
    pagination,
    currentPage,
    onPageChange
}) {



    const [taskToDelete, setTaskToDelete] = useState(null);

    return (
        
        <>
            <section className="task-list">
            {tasks.length === 0 ? (
                totalTasks === 0 ? (
                    <div className="empty-state">
                        <h3>No tasks yet</h3>
                        <p>Create your first task to get started.</p>
                    </div>
                ) : (
                    <div className="empty-state">
                        <h3>No tasks found</h3>
                        <p>Try changing your search or filters.</p>
                    </div>
                )
            ) : (
                <ul className="tasks">
                    {tasks.map((e) => {
                        const dueDateValue = e.dueDate
                            ? String(e.dueDate).slice(0, 10)
                            : "";

                        const now = new Date();
                        const todayValue = [
                            now.getFullYear(),
                            String(now.getMonth() + 1).padStart(2, "0"),
                            String(now.getDate()).padStart(2, "0")
                        ].join("-");

                        const isOverdue =
                            Boolean(dueDateValue) &&
                            e.status !== "done" &&
                            dueDateValue < todayValue;

                        return (
                            <li className="task-card" key={e._id}>
                                <div className="task-card-header">
                                    <h3>{e.title}</h3>

                                    <span className={`status-badge ${e.status}`}>
                                        {e.status}
                                    </span>
                                </div>

                                <div className="task-card-details">
                                    <p>
                                        {e.description || "No description provided."}
                                    </p>

                                    <div className="task-priority">
                                        <span>Priority</span>
                                        <span className={`priority-badge ${e.priority}`}>
                                            {e.priority}
                                        </span>
                                    </div>

                                    <div className={`task-due-date ${isOverdue ? "overdue" : ""}`}>
                                        {dueDateValue ? (
                                            <>
                                                <span>Due date: </span>
                                                <strong>
                                                    {new Date(
                                                        `${dueDateValue}T00:00:00`
                                                    ).toLocaleDateString()}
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

                                <div className="task-card-controls">
                                    <label htmlFor={`status-${e._id}`}>
                                        Status:
                                    </label>

                                    <select
                                        id={`status-${e._id}`}
                                        value={e.status}
                                        onChange={(event) =>
                                            oneUpdatedTask(e._id, event.target.value)
                                        }
                                    >
                                        <option value="to-do">To Do</option>
                                        <option value="in-progress">In Progress</option>
                                        <option value="done">Done</option>
                                    </select>

                                    <label htmlFor={`priority-${e._id}`}>
                                        Priority:
                                    </label>

                                    <select
                                        id={`priority-${e._id}`}
                                        value={e.priority}
                                        onChange={(event) =>
                                            onUpdatePriority(e._id, event.target.value)
                                        }
                                    >
                                        <option value="high">high</option>
                                        <option value="medium">medium</option>
                                        <option value="low">low</option>
                                    </select>
                                </div>

                                <div className="task-card-actions">
                                    <button
                                        className="edit-btn"
                                        onClick={() => onEditTask(e)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="delete-btn"
                                        disabled={deletingTaskId === e._id}
                                        onClick={() => setTaskToDelete(e)}
                                    >
                                        {deletingTaskId === e._id ? "Deleting..." : "Delete"}
                                    </button>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}

            
        </section>


        {pagination && pagination.totalPages > 1 && (
            <div className="pagination">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={!pagination.hasPrevPage}
                >
                    Previous
                </button>

                <span>
                    Page {currentPage} of {pagination.totalPages}
                </span>

                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={!pagination.hasNextPage}
                >
                    Next
                </button>
            </div>
        )}

        
        {taskToDelete && createPortal(
            <div className="confirm-overlay">
                <div className="confirm-dialog">
                    <h3>Delete task?</h3>

                    <p>
                        Are you sure you want to delete
                        <strong> "{taskToDelete.title}"</strong>?
                        This action cannot be undone.
                    </p>

                    <div className="confirm-actions">
                        <button
                            className="cancel-btn"
                            onClick={() => setTaskToDelete(null)}
                        >
                            Cancel
                        </button>

                        <button
                            className="delete-btn"
                            disabled={deletingTaskId === taskToDelete._id}
                            onClick={async () => {
                                await deleteTask(taskToDelete._id);
                                setTaskToDelete(null);
                            }}
                        >
                            {deletingTaskId === taskToDelete._id
                                ? "Deleting..."
                                : "Delete"}
                        </button>
                    </div>
                </div>
            </div>,
            document.body
        )}
        </>
    );
}

export default TaskList;
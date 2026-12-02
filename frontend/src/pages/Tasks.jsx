import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import TaskList from "../components/TaskList";
import EditTaskForm from "../components/EditTaskForm";



const Tasks=()=>{
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    const {
    tasks,
    loading,
    error,
    deletingTaskId,
    editingTask,
    setEditingTask,
    handleDeleteTask,
    handleUpdateStatus,
    handleUpdatePriority,
    handleEditTask
    } = useOutletContext();


    const filterTasks = tasks.filter((task) => {
        const matchesStatus =
            statusFilter === "all" || task.status === statusFilter;

        const matchesPriority =
            priorityFilter === "all" || task.priority === priorityFilter;

        const matchesSearch =
            task.title.toLowerCase().includes(searchTerm.toLowerCase());

            return matchesStatus && matchesPriority && matchesSearch;
    });


    return (
        <section className="tasks-page">
                    <div className="filter-toolbar">
                        <div className="filter-group">
                            <label htmlFor="status-filter">Status</label>
                            <select
                                id="status-filter"
                                value={statusFilter}
                                onChange={(event) => setStatusFilter(event.target.value)}
                            >
                                <option value="all">All Tasks</option>
                                <option value="to-do">To Do</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label htmlFor="priority-filter">Priority</label>
                            <select
                                id="priority-filter"
                                value={priorityFilter}
                                onChange={(event) => setPriorityFilter(event.target.value)}
                            >
                                <option value="all">All Priorities</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                        </div>

                        <div className="filter-group search-group">
                            <label htmlFor="task-search">Search tasks</label>
                            <input
                                id="task-search"
                                type="text"
                                value={searchTerm}
                                placeholder="Search by task title..."
                                onChange={(event) => setSearchTerm(event.target.value)}
                            />
                        </div>
                    </div>

                    <div className="tasks-section">
                        <h2>My Tasks</h2>

                        {loading && <p>Loading...</p>}
                        {error && <p className="error-message">{error}</p>}

                        <TaskList
                            onEditTask={setEditingTask}
                            tasks={filterTasks}
                            totalTasks={tasks.length}
                            deleteTask={handleDeleteTask}
                            deletingTaskId={deletingTaskId}
                            oneUpdatedTask={handleUpdateStatus}
                            onUpdatePriority={handleUpdatePriority}
                        />
                    </div>

                


                {editingTask && (
                <EditTaskForm
                    key={editingTask._id}
                    task={editingTask}
                    onSave={handleEditTask}
                    onCancel={() => setEditingTask(null)}
                />
            )}

            </section>
    );
}

export default Tasks;

import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { getTasks, deleteTask, updateTask } from "../services/taskServices";
import Toast from "../components/Toast";

const DashboardLayout = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [deletingTaskId, setDeletingTaskId] = useState(null);
    const [editingTask, setEditingTask] = useState(null);
    const [toast, setToast] = useState(null);
    const [statistics, setStatistics] = useState({
        totalTasks: 0,
        todoTasks: 0,
        inprogressTasks: 0,
        completedTasks: 0,
        highPriorityTasks: 0,
        mediumPriorityTasks: 0,
        lowPriorityTasks: 0
    });
    const [currentPage, setCurrentPage] = useState(1);
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 0,
        totalTasks: 0,
        limit: 10,
        hasNextPage: false,
        hasPrevPage: false
    });

    const [filters, setFilters] = useState({
        search: "",
        status: "all",
        priority: "all"
    });

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => {
            setToast(null);
        }, 3000);

        return () => clearTimeout(timer);
    }, [toast]);

    const fetchTasks = async (page) => {
        setLoading(true);
        setError("");

        try {
            const result = await getTasks(page, 10, filters);

            setTasks(result.tasks);
            setPagination(result.pagination);
            setStatistics(result.statistics);

        } catch (error) {
            setError(error.message);
            console.error(error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks(currentPage);
    }, [currentPage, filters]);

    const handlePageChange = (page) => {
        if (page < 1 || page > pagination.totalPages) return;
        setCurrentPage(page);
    };

    const handleTaskCreated = (createdTask) => {
        if (currentPage === 1) {
            setTasks((previousTasks) => [
                createdTask,
                ...previousTasks
            ]);
        } else {
            setCurrentPage(1);
        }

        setPagination((previous) => ({
            ...previous,
            totalTasks: previous.totalTasks + 1
        }));

        setToast({
            message: "Task created successfully!",
            type: "success"
        });
    };

    const handleDeleteTask = async (id) => {
        setDeletingTaskId(id);

        try {
            await deleteTask(id);

            setPagination((previous) => ({
                ...previous,
                totalTasks: Math.max(0, previous.totalTasks - 1)
            }));

            setToast({
                message: "Task deleted successfully!",
                type: "success"
            });

            if (tasks.length === 1 && currentPage > 1) {
                setCurrentPage((previous) => previous - 1);
            } else {
                fetchTasks(currentPage);
            }
        } catch (error) {
            setError(error.message);

            setToast({
                message: error.message || "Something went wrong. Please try again.",
                type: "error"
            });

            console.error(error.message);
        } finally {
            setDeletingTaskId(null);
        }
    };

    const handleUpdateStatus = async (id, newStatus) => {
        try {
            const updatedTask = await updateTask(id, {
                status: newStatus
            });

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task._id === updatedTask._id ? updatedTask : task
                )
            );

            setToast({
                message: "Task status updated successfully!",
                type: "success"
            });
        } catch (error) {
            setError(error.message);
            setToast({
                message: error.message || "Something went wrong. Please try again.",
                type: "error"
            });
        }
    };

    const handleUpdatePriority = async (id, newPriority) => {
        try {
            const updatedTask = await updateTask(id, {
                priority: newPriority
            });

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task._id === updatedTask._id ? updatedTask : task
                )
            );

            setToast({
                message: "Task priority updated successfully!",
                type: "success"
            });
        } catch (error) {
            setError(error.message);
            setToast({
                message: error.message || "Something went wrong. Please try again.",
                type: "error"
            });
        }
    };

    const handleEditTask = async (id, updatedData) => {
        try {
            const updatedTask = await updateTask(id, updatedData);

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task._id === updatedTask._id ? updatedTask : task
                )
            );

            setToast({
                message: "Task updated successfully!",
                type: "success"
            });

            setEditingTask(null);
        } catch (error) {
            setError(error.message);
            setToast({
                message: error.message || "Something went wrong. Please try again.",
                type: "error"
            });
        }
    };

    return (
        <div className="dashboard">
            <Sidebar />

            <main className="dashboard-main">
                <Navbar />

                <Toast
                    message={toast?.message}
                    type={toast?.type}
                />

                <Outlet context={{
                    tasks,
                    setTasks,
                    loading,
                    error,
                    statistics,
                    deletingTaskId,
                    editingTask,
                    setEditingTask,
                    handleTaskCreated,
                    handleDeleteTask,
                    handleEditTask,
                    handleUpdateStatus,
                    handleUpdatePriority,
                    currentPage,
                    pagination,
                    handlePageChange,
                    filters,
                    setFilters,
                }} />
            </main>
        </div>
    );
};

export default DashboardLayout;

import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { getTasks, deleteTask ,updateTask} from "../services/taskServices";
import Toast from "../components/Toast";


const DashboardLayout = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [deletingTaskId, setDeletingTaskId] = useState(null);
    const [editingTask, setEditingTask] = useState(null);
    const [toast, setToast] = useState(null);

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => {
            setToast(null);
        }, 3000);

        return () => clearTimeout(timer);
    }, [toast]);

    useEffect(() => {
    const fetchTasks = async () => {
        setLoading(true);
        setError("");

        try {
            const allTasks = await getTasks();
            setTasks(allTasks);
        } catch (error) {
            setError(error.message);
            console.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    fetchTasks();
    }, []);


    const handleTaskCreated = (createdTask) => {
    setTasks((previousTasks) => [
        createdTask,
        ...previousTasks
    ]);
    setToast({
        message: "Task created successfully!",
        type: "success"
    });
    
    };

    const handleDeleteTask=async (id)=>{
        setDeletingTaskId(id);
      try {
        await deleteTask(id)
        setTasks((previousTasks) =>
            previousTasks.filter((task) => task._id !== id)
        );
        setToast({
            message: "Task deleted successfully!",
            type: "success"
        });
      } catch (error) {
        setError(error.message)
        setToast({
            message: error.message || "Something went wrong. Please try again.",
            type: "error"
        });
        console.error(error.message);
      }finally{
        setDeletingTaskId(null)
      }
    }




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
        console.error(error.message);
    }
    };




    





  const handleUpdatePriority = async (id, newPriority) => {
    try {
        const updatedPriority = await updateTask(id, {
            priority: newPriority
        });

        setTasks((previousTasks) =>
            previousTasks.map((task) =>
                task._id === updatedPriority._id
                    ? updatedPriority
                    : task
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
        console.error(error.message);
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
        console.error("Failed to edit task:", error.message);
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
                    deletingTaskId,
                    editingTask,
                    setEditingTask,
                    handleTaskCreated,
                    handleDeleteTask,
                    handleEditTask,
                    handleUpdateStatus,
                    handleUpdatePriority
                }} />            
            </main>
        </div>
    );
};

export default DashboardLayout;
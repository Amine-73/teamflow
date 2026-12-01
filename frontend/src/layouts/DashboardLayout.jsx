import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState, useEffect } from "react";
import { getTasks, deleteTask ,updateTask} from "../services/taskServices";


const DashboardLayout = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [deletingTaskId, setDeletingTaskId] = useState(null);
    const [editingTask, setEditingTask] = useState(null);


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
    };

    const handleDeleteTask=async (id)=>{
        setDeletingTaskId(id);
      try {
        await deleteTask(id)
        setTasks((previousTasks) =>
            previousTasks.filter((task) => task._id !== id)
        );
      } catch (error) {
        setError(error.message)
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
    } catch (error) {
        setError(error.message);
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
    } catch (error) {
        setError(error.message);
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

        setEditingTask(null);
    } catch (error) {
        setError(error.message);
        console.error("Failed to edit task:", error.message);
    }
};



    return (
        <div className="dashboard">
            <Sidebar />

            <main className="dashboard-main">
                <Navbar />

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
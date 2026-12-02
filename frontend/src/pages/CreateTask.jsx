import { useOutletContext, useNavigate } from "react-router-dom";
import AddTaskForm from "../components/AddTaskForm";



const CreateTask=()=>{
    const { handleTaskCreated } = useOutletContext();
    const navigate = useNavigate();

    const handleCreateTask = (createdTask) => {
        handleTaskCreated(createdTask);
        navigate("/tasks");
    };

    return (
        <aside className="dashboard-create">
            <AddTaskForm onTaskCreated={handleCreateTask} />
        </aside>
    );
}


export default CreateTask;
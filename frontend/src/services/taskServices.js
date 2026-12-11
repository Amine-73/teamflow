const API_URL = import.meta.env.VITE_API_URL;


const getAuthHeaders = () => ({
    Authorization: `Bearer ${sessionStorage.getItem("token")}`
});


export const getTasks = async (
    page = 1,
    limit = 10,
    filters = {}
) => {
    const params = new URLSearchParams({
        page,
        limit,
        search: filters.search || "",
        status: filters.status || "all",
        priority: filters.priority || "all"
    });

    const response = await fetch(
        `${API_URL}/tasks?${params.toString()}`,
        {
            headers: getAuthHeaders()
        }
    );

    if (!response.ok) {
        throw new Error(`Retrieve data failed: ${response.status}`);
    }

    const result = await response.json();

    return {
        tasks: result.data,
        pagination: result.pagination,
        statistics: result.statistics,
        recentTasks: result.recentTasks
    };
};


export const createTask=async (newTask)=>{
    const response=await fetch(`${API_URL}/tasks`,{
        method:"POST",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json"
        },
        body:JSON.stringify(newTask)
    })
    if(!response.ok){
        throw new Error (`Failed to add new Task ${response.status}`)
    }
    const tasks=await response.json();
    return tasks.data;
}


export const updateTask=async (id,updateTask)=>{
    const response=await fetch(`${API_URL}/tasks/${id}`,{
        method:"PATCH",
        headers: {
            ...getAuthHeaders(),
            "Content-Type": "application/json"
        },
        body:JSON.stringify(updateTask),
    })

    if(!response.ok){
        throw new Error (`Failed to update task ${response.status}`)
    }
    const updatedData=await response.json();
    return updatedData.data;
}

export const deleteTask=async (id)=>{
    const response=await fetch(`${API_URL}/tasks/${id}`,{
        method:"DELETE",
        headers: getAuthHeaders()
    });
    if(!response.ok){3
        throw new Error (`Failed to Delete task ${response.status}`)
    }
    
}
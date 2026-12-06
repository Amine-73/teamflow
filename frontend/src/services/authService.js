
const API_URL = import.meta.env.VITE_API_URL;

if (!API_URL) {
    throw new Error("VITE_API_URL is not configured");
}

export const registerUser = async (userData) => {
    const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(userData)
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Something went wrong. Please try again."
        );
    }

    return result.data;
};

export const loginUser=async (credentials)=>{
    const response=await fetch(`${API_URL}/auth/login`,{
        method:"POST",
        headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify(credentials)
    })
    const result =await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Something went wrong. Please try again."
        );
    }
    return result.data;
}





export const getCurrentUser = async (token) => {
    const response = await fetch(`${API_URL}/auth/me`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Failed to retrieve user");
    }

    return result.data;
};
